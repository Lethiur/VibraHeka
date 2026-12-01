import IEmailTemplateSettingsRepository from "@admin/emailTemplates/Domain/Repositories/IEmailTemplateSettingsRepository";
import EmailTemplatesSettingsDatasource from "@admin/emailTemplates/Data/Datasources/EmailTemplatesSettingsDatasource";
import { EmailTemplateForAction } from "@admin/emailTemplates/Domain/Models/EmailTemplateForAction";
import { Result } from "neverthrow";
import { EmailTemplateErrors } from "@admin/emailTemplates/Domain/Errors/EmailTemplateErrors";
import EmailTemplateSettingsMapper from "@admin/emailTemplates/Data/Mappers/EmailTemplateSettingsMapper";

/**
 * Implementation of the email template settings repository.
 */
export default class EmailTemplateSettingsRepositoryImpl implements IEmailTemplateSettingsRepository {

    constructor(
        private readonly Datasource: EmailTemplatesSettingsDatasource,
        private readonly Mapper: EmailTemplateSettingsMapper = new EmailTemplateSettingsMapper()
    ) {
    }

    /**
     * Gets the templates settings.
     * @returns {Promise<Result<EmailTemplateForAction[], EmailTemplateErrors>>} The templates settings.
     */
    public async GetTemplatesSettings(): Promise<Result<EmailTemplateForAction[], EmailTemplateErrors>> {
        const result = await this.Datasource.GetTemplatesSettings();
        return result
            .map((response) => response.templateList.map((dto) => this.Mapper.ToDomain(dto)))
            .mapErr((error) => error as EmailTemplateErrors);
    }

    /**
     * Saves the template for action.
     * @param EmaiLTemplateForAction The template for action to save.
     * @returns {Promise<Result<void, EmailTemplateErrors>>} The result of the save operation.
     */
    public async SaveTemplate(EmaiLTemplateForAction: EmailTemplateForAction): Promise<Result<void, EmailTemplateErrors>> {
        const result = await this.Datasource.SaveTemplateForAction(this.Mapper.ToUpdateRequest(EmaiLTemplateForAction));
        return result.mapErr((error) => error as EmailTemplateErrors);
    }
}
