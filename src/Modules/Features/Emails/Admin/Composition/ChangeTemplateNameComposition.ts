import EmailTemplateDatasource from "@emails/Admin/Data/Datasources/EmailTemplateDatasource";
import IEmailTemplateRepository from "@emails/Domain/Repositories/IEmailTemplateRepository";
import IChangeTemplateNameUseCase from "@emails/Admin/Application/UseCases/ChangeTemplateName/IChangeTempalteNameUseCase";
import ChangeTemplateNameUseCaseImpl from "@emails/Admin/Application/UseCases/ChangeTemplateName/ChangeTemplateNameUseCaseImpl";
import EmailTemplateRepositoryImpl from "@emails/Admin/Data/Repositories/EmailTemplateRepositoryImpl";


const datasource: EmailTemplateDatasource = new EmailTemplateDatasource();
const repository: IEmailTemplateRepository = new EmailTemplateRepositoryImpl(datasource);
const changeTemplateNameUseCase: IChangeTemplateNameUseCase = new ChangeTemplateNameUseCaseImpl(repository);

export default changeTemplateNameUseCase;