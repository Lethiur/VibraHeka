#!/usr/bin/env bash
set -euo pipefail

usage() {
  echo "Usage: $0 <upsert|delete>" >&2
}

if [[ $# -ne 1 ]]; then
  usage
  exit 1
fi

ACTION="$1"
if [[ "$ACTION" != "upsert" && "$ACTION" != "delete" ]]; then
  echo "Error: Unsupported action '$ACTION'. Expected 'upsert' or 'delete'." >&2
  usage
  exit 1
fi

for tool in aws jq; do
  if ! command -v "$tool" >/dev/null 2>&1; then
    echo "Error: Required tool '$tool' is not installed or not in PATH." >&2
    exit 1
  fi
done

for var_name in AWS_REGION AMPLIFY_APP_ID AMPLIFY_DOMAIN_NAME AMPLIFY_BRANCH_NAME SUBDOMAIN_PREFIX; do
  if [[ -z "${!var_name:-}" ]]; then
    echo "Error: Required environment variable '$var_name' is empty or unset." >&2
    exit 1
  fi
done

if [[ "$SUBDOMAIN_PREFIX" == "www" ]]; then
  echo "Error: Refusing to $ACTION reserved production subdomain prefix 'www'." >&2
  exit 1
fi

if [[ ! "$SUBDOMAIN_PREFIX" =~ ^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$ ]]; then
  echo "Error: Invalid SUBDOMAIN_PREFIX '$SUBDOMAIN_PREFIX'. Must match ^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$." >&2
  exit 1
fi

MAX_ATTEMPTS="${MAX_ATTEMPTS:-20}"
SLEEP_SECONDS="${SLEEP_SECONDS:-15}"

if ! [[ "$MAX_ATTEMPTS" =~ ^[0-9]+$ ]] || (( MAX_ATTEMPTS < 1 )); then
  echo "Error: MAX_ATTEMPTS must be a positive integer (got '$MAX_ATTEMPTS')." >&2
  exit 1
fi

if ! [[ "$SLEEP_SECONDS" =~ ^[0-9]+$ ]]; then
  echo "Error: SLEEP_SECONDS must be a non-negative integer (got '$SLEEP_SECONDS')." >&2
  exit 1
fi

ERR_FILE="$(mktemp)"
trap 'rm -f "$ERR_FILE"' EXIT

sleep_if_configured() {
  if (( SLEEP_SECONDS > 0 )); then
    sleep "$SLEEP_SECONDS"
  fi
}

attempt=1
while (( attempt <= MAX_ATTEMPTS )); do
  : > "$ERR_FILE"
  if ! DOMAIN_JSON="$(aws amplify get-domain-association \
    --region "$AWS_REGION" \
    --app-id "$AMPLIFY_APP_ID" \
    --domain-name "$AMPLIFY_DOMAIN_NAME" \
    --output json 2>"$ERR_FILE")"; then
    err_msg="$(cat "$ERR_FILE")"
    if [[ "$err_msg" == *"NotFoundException"* ]]; then
      if [[ "$ACTION" == "delete" ]]; then
        echo "Info: Domain association '$AMPLIFY_DOMAIN_NAME' not found for app '$AMPLIFY_APP_ID'; nothing to delete."
        exit 0
      fi
      echo "Error: Base domain '$AMPLIFY_DOMAIN_NAME' must be associated with Amplify app '$AMPLIFY_APP_ID' before registering subdomain '$SUBDOMAIN_PREFIX'." >&2
      exit 1
    fi

    echo "Error: Failed to get Amplify domain association '$AMPLIFY_DOMAIN_NAME' for app '$AMPLIFY_APP_ID': $err_msg" >&2
    exit 1
  fi

  domain_status="$(jq -r '.domainAssociation.domainStatus // ""' <<<"$DOMAIN_JSON")"
  case "$domain_status" in
    CREATING|UPDATING|IN_PROGRESS|PENDING_DEPLOYMENT|REQUESTING_CERTIFICATE)
      if (( attempt == MAX_ATTEMPTS )); then
        echo "Error: Timed out after $MAX_ATTEMPTS attempts waiting for Amplify domain '$AMPLIFY_DOMAIN_NAME' (last status: '$domain_status')." >&2
        exit 1
      fi
      echo "Info: Amplify domain '$AMPLIFY_DOMAIN_NAME' is currently '$domain_status' (attempt $attempt/$MAX_ATTEMPTS); waiting ${SLEEP_SECONDS}s..."
      sleep_if_configured
      ((attempt++))
      continue
      ;;
  esac

  current_settings="$(jq -c '[.domainAssociation.subDomains[]?.subDomainSetting | select((.branchName // "") != "") | {prefix: (.prefix // ""), branchName}]' <<<"$DOMAIN_JSON")"

  if [[ "$ACTION" == "upsert" ]]; then
    already_exists="$(jq -r \
      --arg prefix "$SUBDOMAIN_PREFIX" \
      --arg branch "$AMPLIFY_BRANCH_NAME" \
      'any(.[]; .prefix == $prefix and .branchName == $branch)' \
      <<<"$current_settings")"
    if [[ "$already_exists" == "true" ]]; then
      echo "Info: Subdomain '$SUBDOMAIN_PREFIX.$AMPLIFY_DOMAIN_NAME' -> '$AMPLIFY_BRANCH_NAME' is already registered."
      exit 0
    fi

    updated_settings="$(jq -c \
      --arg prefix "$SUBDOMAIN_PREFIX" \
      --arg branch "$AMPLIFY_BRANCH_NAME" \
      '[.[] | select(.prefix != $prefix)] + [{prefix: $prefix, branchName: $branch}]' \
      <<<"$current_settings")"
  else
    prefix_exists="$(jq -r \
      --arg prefix "$SUBDOMAIN_PREFIX" \
      'any(.[]; .prefix == $prefix)' \
      <<<"$current_settings")"
    if [[ "$prefix_exists" != "true" ]]; then
      echo "Info: Subdomain '$SUBDOMAIN_PREFIX.$AMPLIFY_DOMAIN_NAME' is already absent."
      exit 0
    fi

    updated_settings="$(jq -c \
      --arg prefix "$SUBDOMAIN_PREFIX" \
      '[.[] | select(.prefix != $prefix)]' \
      <<<"$current_settings")"

    remaining_count="$(jq -r 'length' <<<"$updated_settings")"
    if (( remaining_count == 0 )); then
      echo "Error: Refusing to delete subdomain '$SUBDOMAIN_PREFIX' because it would remove the last subdomain from '$AMPLIFY_DOMAIN_NAME'." >&2
      exit 1
    fi
  fi

  PAYLOAD="$(jq -c \
    --arg appId "$AMPLIFY_APP_ID" \
    --arg domainName "$AMPLIFY_DOMAIN_NAME" \
    --argjson subDomainSettings "$updated_settings" \
    '{
      appId: $appId,
      domainName: $domainName,
      subDomainSettings: $subDomainSettings
    }
    + (if .domainAssociation.enableAutoSubDomain != null then { enableAutoSubDomain: .domainAssociation.enableAutoSubDomain } else {} end)
    + (if ((.domainAssociation.autoSubDomainCreationPatterns | type) == "array" and (.domainAssociation.autoSubDomainCreationPatterns | length) > 0) then { autoSubDomainCreationPatterns: .domainAssociation.autoSubDomainCreationPatterns } else {} end)
    + (if ((.domainAssociation.autoSubDomainIAMRole // "") != "") then { autoSubDomainIAMRole: .domainAssociation.autoSubDomainIAMRole } else {} end)
    + (if (.domainAssociation.certificate.type == "CUSTOM" and ((.domainAssociation.certificate.customCertificateArn // "") != "")) then { certificateSettings: { type: "CUSTOM", customCertificateArn: .domainAssociation.certificate.customCertificateArn } } else {} end)' \
    <<<"$DOMAIN_JSON")"

  : > "$ERR_FILE"
  if aws amplify update-domain-association \
    --region "$AWS_REGION" \
    --cli-input-json "$PAYLOAD" >/dev/null 2>"$ERR_FILE"; then
    echo "Info: Successfully executed '$ACTION' for '$SUBDOMAIN_PREFIX.$AMPLIFY_DOMAIN_NAME' (branch '$AMPLIFY_BRANCH_NAME')."
    exit 0
  fi

  update_err="$(cat "$ERR_FILE")"
  update_err_lower="$(tr '[:upper:]' '[:lower:]' <<<"$update_err")"

  is_transient="false"
  if [[ "$update_err" == *"LimitExceededException"* ]]; then
    is_transient="true"
  elif [[ "$update_err" == *"BadRequestException"* ]] && [[ "$update_err_lower" == *"updating"* || "$update_err_lower" == *"in progress"* || "$update_err_lower" == *"pending"* ]]; then
    is_transient="true"
  fi

  if [[ "$is_transient" == "true" ]]; then
    if (( attempt == MAX_ATTEMPTS )); then
      echo "Error: Timed out after $MAX_ATTEMPTS attempts updating Amplify domain '$AMPLIFY_DOMAIN_NAME': $update_err" >&2
      exit 1
    fi
    echo "Info: Transient Amplify update conflict (attempt $attempt/$MAX_ATTEMPTS); retrying in ${SLEEP_SECONDS}s..."
    sleep_if_configured
    ((attempt++))
    continue
  fi

  echo "Error: Failed to update Amplify domain association '$AMPLIFY_DOMAIN_NAME': $update_err" >&2
  exit 1
done
