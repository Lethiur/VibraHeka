locals {
  is_production = terraform.workspace == "main"

  common_tags = {
    Project         = var.project_name
    Environment     = terraform.workspace
    EnvironmentType = local.is_production ? "production" : "development"
    IsProduction    = tostring(local.is_production)
    Layer           = "Frontend"
    ManagedBy       = "Terraform"
  }

  module_tags = {
    Module     = "AmplifyApp"
    Component  = "Amplify"
    Persistent = "true"
  }
}

resource "aws_amplify_app" "VH_Amplify" {
  name         = var.app_name
  repository   = var.repository_url
  access_token = var.github_access_token
  platform     = "WEB"

  build_spec = file("${path.module}/amplify.yml")

  enable_branch_auto_build    = true
  enable_auto_branch_creation = false

  environment_variables = var.environment_variables

  custom_rule {
    source = "</^[^.]+$|\\.(?!(css|gif|ico|jpg|jpeg|js|mjs|png|txt|svg|woff|woff2|ttf|map|json|webp)$)([^.]+$)/>"
    target = "/index.html"
    status = "200"
  }

  tags = merge(local.module_tags, var.tags)
}