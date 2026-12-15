locals {
  is_production   = terraform.workspace == "main"
  workspace_slug  = trim(replace(lower(terraform.workspace), "_", "-"), "-")
  frontend_domain = local.is_production ? var.base_domain : "${local.workspace_slug}.${var.base_domain}"
  backend_domain  = "${local.workspace_slug}-backend.${var.base_domain}"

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

resource "terraform_data" "workspace_subdomain" {
  count = var.manage_custom_subdomain && !local.is_production ? 1 : 0

  input = {
    app_id      = aws_amplify_branch.this.app_id
    branch_name = aws_amplify_branch.this.branch_name
    domain_name = var.base_domain
    prefix      = local.workspace_slug
    region      = data.aws_region.current.region
  }

  triggers_replace = [
    aws_amplify_branch.this.app_id,
    aws_amplify_branch.this.branch_name,
    var.base_domain,
    local.workspace_slug,
    data.aws_region.current.region,
  ]

  provisioner "local-exec" {
    interpreter = ["bash", "-c"]
    command     = "bash \"${path.module}/scripts/manage_amplify_subdomain.sh\" upsert"

    environment = {
      AWS_REGION          = self.input.region
      AMPLIFY_APP_ID      = self.input.app_id
      AMPLIFY_DOMAIN_NAME = self.input.domain_name
      AMPLIFY_BRANCH_NAME = self.input.branch_name
      SUBDOMAIN_PREFIX    = self.input.prefix
    }
  }

  provisioner "local-exec" {
    when        = destroy
    interpreter = ["bash", "-c"]
    command     = "bash \"${path.module}/scripts/manage_amplify_subdomain.sh\" delete"

    environment = {
      AWS_REGION          = self.input.region
      AMPLIFY_APP_ID      = self.input.app_id
      AMPLIFY_DOMAIN_NAME = self.input.domain_name
      AMPLIFY_BRANCH_NAME = self.input.branch_name
      SUBDOMAIN_PREFIX    = self.input.prefix
    }
  }
}

