output "amplify_app_id" {
  description = "Amplify app id used for branch operations"
  value       = data.terraform_remote_state.amplify_app_state.outputs.amplify_app_id
}

output "backend_api_base_url" {
  description = "Backend API base URL configured for this Amplify branch"
  value       = "https://${local.backend_domain}/api/v1"
}
