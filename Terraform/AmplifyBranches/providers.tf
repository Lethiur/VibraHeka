provider "aws" {
  region = "eu-west-1"

  default_tags {
    tags = local.common_tags
  }
}

terraform {
  required_version = ">= 1.4.0"

  backend "s3" {
    bucket  = "vibraheka-tf"
    key     = "amplify-app-branches"
    region  = "eu-west-1"
    encrypt = true
  }
}

data "aws_region" "current" {}

data "terraform_remote_state" "amplify_app_state" {
  backend   = "s3"
  workspace = "main"
  config = {
    bucket = "vibraheka-tf"
    key    = "amplify-app"
    region = "eu-west-1"
  }
}


