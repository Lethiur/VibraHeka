import { EmailTemplate } from "@admin/emailTemplates/Domain/Models/EmailTemplate";
import { GetTemplatesResponseTemplatesInner } from "@/Generated/api/emailtemplates";

export default class EmailTemplateMapper {
  public ToDomain(dto: GetTemplatesResponseTemplatesInner): EmailTemplate {
    return {
      ID: dto.id ?? "",
      Name: dto.name ?? "",
      Created: dto.created ?? "",
      LastModified: dto.lastModified ?? "",
    };
  }
}
