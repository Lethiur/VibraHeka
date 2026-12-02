import EmailTemplateDatasource from "@emails/Admin/Data/Datasources/EmailTemplateDatasource";
import IEmailTemplateRepository from "@emails/Domain/Repositories/IEmailTemplateRepository";
import IChangeTemplateContentUseCase from "@emails/Admin/Application/UseCases/ChangeTemplateContent/IChangeTemplateContentUseCase";
import ChangeTemplateContentUseCaseImpl from "@emails/Admin/Application/UseCases/ChangeTemplateContent/ChangeTemplateContentUseCaseImpl";
import EmailTemplateRepositoryImpl from "@emails/Admin/Data/Repositories/EmailTemplateRepositoryImpl";

/**
 * Composition root for the change template content use case.
 */
const datasource: EmailTemplateDatasource = new EmailTemplateDatasource();
const repository: IEmailTemplateRepository = new EmailTemplateRepositoryImpl(datasource);
const changeTemplateContentUseCase: IChangeTemplateContentUseCase = new ChangeTemplateContentUseCaseImpl(repository);

export default changeTemplateContentUseCase;