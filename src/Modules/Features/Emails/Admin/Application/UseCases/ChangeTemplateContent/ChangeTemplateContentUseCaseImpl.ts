import { Result } from "neverthrow";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";
import IEmailTemplateRepository from "@emails/Domain/Repositories/IEmailTemplateRepository";
import IChangeTemplateContentUseCase from "@emails/Admin/Application/UseCases/ChangeTemplateContent/IChangeTemplateContentUseCase";

/**
 * Implementation of the change template content use case.
 */
export default class ChangeTemplateContentUseCaseImpl implements IChangeTemplateContentUseCase {
    constructor(private repository: IEmailTemplateRepository) { }

    /**
     * Changes the content of an email template.
     * @param templateId The ID of the email template.
     * @param newContent The new content of the email template.
     * @returns A promise that resolves to a Result object containing either void or an error message.
     */
    public async Execute(templateId: string, newContent: string): Promise<Result<void, EmailTemplateErrors>> {
        const file = new File([newContent], 'content.html', { type: 'application/html' });
        return this.repository.EditTemplateContent(templateId, file);
    }
}