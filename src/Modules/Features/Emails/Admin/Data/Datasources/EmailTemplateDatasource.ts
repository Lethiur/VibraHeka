import BackendDatasource from "@core/Data/Datasources/BackendDatasource";
import { Result } from "neverthrow";
import {
    AddAttachmentResponse,
    AdminEmailTemplatesApi,
    Configuration,
    CreateEmailTemplateResponse,
    GetEmailTemplateContentResponse,
    GetTemplatesResponse,
} from "@/Generated/api/emailtemplates";
import { BASE_PATH } from "@/Generated/api/emailtemplates/base.ts";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys.ts";

/**
 * EmailTemplateDatasource is a class that is used to get the email templates from the API.
 */
export default class EmailTemplateDatasource extends BackendDatasource {
    private readonly Api: AdminEmailTemplatesApi;

    constructor() {
        super();
        const config = new Configuration({
            accessToken: () => this.StorageService.getString(STORAGE_KEYS.AUTH_TOKEN) || "",
        });
        this.Api = new AdminEmailTemplatesApi(config, BASE_PATH, this.AxiosInstance);
    }

    /**
     * Get all email templates.
     * @returns The list of email templates.
     */
    public async GetAllTemplates(): Promise<Result<GetTemplatesResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.getAllEmailTemplates());
    }

    /**
     * Add an attachment to an email template.
     * @param templateId The ID of the email template.
     * @param file The file to add as an attachment.
     * @param attachmentName The name of the attachment.
     * @returns The result of the operation.
     */
    public async AddAttachment(templateId: string, file: File, attachmentName: string): Promise<Result<AddAttachmentResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.addAttachmentToEmailTemplate(attachmentName, templateId, file));
    }

    /**
     * Change the name of an email template.
     * @param templateId The ID of the email template.
     * @param newName The new name of the email template.
     * @returns The result of the operation.
     */
    public async ChangeTemplateName(templateId: string, newName: string): Promise<Result<void, string>> {
        return this.PerformAndUnwrap(() => this.Api.changeTemplateName({ templateID: templateId, name: newName }));
    }

    /**
     * Edit the content of an email template.
     * @param templateId The ID of the email template.
     * @param newContent The new content of the email template.
     * @returns The result of the operation.
     */
    public async EditTemplateContent(templateId: string, newContent: File): Promise<Result<void, string>> {
        return this.PerformAndUnwrap(() => this.Api.updateEmailTemplateContent(templateId, newContent));
    }

    /**
     * Get the URL of an email template.
     * @param templateId The ID of the email template.
     * @returns The URL of the email template content.
     */
    public async GetTemplateContentUrl(templateId: string): Promise<Result<GetEmailTemplateContentResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.getEmailTemplateContent(templateId));
    }

    /**
     * Create a new email template skeleton.
     * @param templateName The name of the email template.
     * @returns The ID of the new email template.
     */
    public CreateTemplateSkeleton(templateName: string): Promise<Result<CreateEmailTemplateResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.createEmailTemplate({ name: templateName }));
    }
}
