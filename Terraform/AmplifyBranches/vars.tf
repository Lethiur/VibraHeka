variable "branch_name" {
  description = "Main branch to create explicitly in Amplify"
  type        = string
  default     = "main"
}

variable "tags" {
  description = "Tags for Amplify resources"
  type        = map(string)
  default     = {}
}

variable "project_name" {
  description = "Project name used for resource tagging"
  type        = string
  default     = "VibraHeka"
}

variable "base_domain" {
  description = "Root Route53 domain used for backend API subdomains"
  type        = string
  default     = "vibraheka.com"
}
