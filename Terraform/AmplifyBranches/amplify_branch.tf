locals {
  is_production  = terraform.workspace == "main"
  workspace_slug = trim(replace(lower(terraform.workspace), "_", "-"), "-")
  backend_domain = "${local.workspace_slug}-backend.${var.base_domain}"

  common_tags = {
    Project         = var.project_name
    Environment     = terraform.workspace
    EnvironmentType = local.is_production ? "production" : "development"
    IsProduction    = tostring(local.is_production)
    Layer           = "Frontend"
    ManagedBy       = "Terraform"
  }

  module_tags = {
    Module     = "AmplifyBranches"
    Component  = "Amplify"
    Persistent = "false"
  }
}

resource "aws_amplify_branch" "this" {
  app_id       = data.terraform_remote_state.amplify_app_state.outputs.amplify_app_id
  branch_name  = var.branch_name
  display_name = local.workspace_slug
  stage        = var.branch_name == "main" ? "PRODUCTION" : "DEVELOPMENT"

  enable_auto_build = true

  framework = "React"

  environment_variables = {
    VITE_API_BASE_URL = "https://${local.backend_domain}/api/v1"
  }

  tags = merge(local.module_tags, var.tags)
}

