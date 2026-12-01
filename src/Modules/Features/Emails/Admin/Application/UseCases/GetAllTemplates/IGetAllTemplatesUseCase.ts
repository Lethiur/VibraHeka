import { Result } from "neverthrow";
import { EmailTemplate } from "@emails/Domain/Models/EmailTemplate";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";

/**
 * Interface for the get all templates use case.
 */
export interface IGetAllTemplatesUseCase {

    /**
     * Executes the get all templates use case.
     * @returns A promise that resolves to a Result object containing either the email templates or an error message.
     */
    execute(): Promise<Result<EmailTemplate[], EmailTemplateErrors>>;
}