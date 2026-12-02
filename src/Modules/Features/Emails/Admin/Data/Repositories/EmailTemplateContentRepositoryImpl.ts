import { Result } from "neverthrow";
import IEmailTemplateContentRepository from "@emails/Domain/Repositories/IEmailTemplateContentRepository";
import EmailTemplateContentDatasource from "../Datasources/EmailTemplateContentDatasource";
import EmailTemplateFileDatasource from "../Datasources/EmailTemplateFileDatasource";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";

/**
 * Implementation of the email template content repository.
 */
export default class EmailTemplateContentRepositoryImpl implements IEmailTemplateContentRepository {
    /**
     * Creates an instance of EmailTemplateContentRepositoryImpl.
     * @param Datasource The datasource that retrieves the pre-signed download URL from the backend.
     * @param FileDatasource The datasource that downloads the template content from storage.
     */
    constructor(
        private readonly Datasource: EmailTemplateContentDatasource,
        private readonly FileDatasource: EmailTemplateFileDatasource = new EmailTemplateFileDatasource()
    ) { }

    /**
     * Gets the content of an email template by first retrieving its pre-signed URL
     * and then downloading the raw file content.
     * @param templateID The ID of the email template.
     * @returns A promise that resolves to a `Result` object containing either the email template content or an error message.
     */
    public async GetEmailTemplateContent(templateID: string): Promise<Result<string, EmailTemplateErrors>> {
        const urlResult = await this.Datasource.GetEmailTemplateContent(templateID);
        if (urlResult.isErr()) {
            return urlResult.map(() => "").mapErr((error) => error as EmailTemplateErrors);
        }

        const contentResult = await this.FileDatasource.DownloadContent(urlResult.value.url);
        return contentResult.mapErr((error) => error as EmailTemplateErrors);
    }
}
