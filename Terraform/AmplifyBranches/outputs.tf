output "amplify_app_id" {
  description = "Amplify app id used for branch operations"
  value       = data.terraform_remote_state.amplify_app_state.outputs.amplify_app_id
}

output "backend_api_base_url" {
  description = "Backend API base URL configured for this Amplify branch"
  value       = "https://${local.backend_domain}/api/v1"
}

output "frontend_domain" {
  description = "Frontend domain configured for this Amplify workspace"
  value       = local.frontend_domain
}

output "frontend_url" {
  description = "Frontend HTTPS URL configured for this Amplify workspace"
  value       = "https://${local.frontend_domain}"
}
