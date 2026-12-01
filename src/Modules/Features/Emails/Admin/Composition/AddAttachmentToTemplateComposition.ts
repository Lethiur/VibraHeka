import { IAddAttachmentToTemplateUseCase } from "@emails/Admin/Application/UseCases/AddAttachment/IAddAttachmentToTemplateUseCase";
import EmailTemplateRepositoryImpl from "@emails/Admin/Data/Repositories/EmailTemplateRepositoryImpl";
import IEmailTemplateRepository from "@emails/Domain/Repositories/IEmailTemplateRepository";
import EmailTemplateDatasource from "@emails/Admin/Data/Datasources/EmailTemplateDatasource";
import AddAttachmentToTemplateUseCaseImpl from "@emails/Admin/Application/UseCases/AddAttachment/AddAttachmentToTemplateUseCaseImpl";

/**
 * Composition root for the add attachment to template use case.
 */
const datasource: EmailTemplateDatasource = new EmailTemplateDatasource();
const repository: IEmailTemplateRepository = new EmailTemplateRepositoryImpl(datasource);
const addAttachmentToTemplateUseCase: IAddAttachmentToTemplateUseCase = new AddAttachmentToTemplateUseCaseImpl(repository);

export default addAttachmentToTemplateUseCase;     