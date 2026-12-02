import EmailTemplateDatasource from "@emails/Admin/Data/Datasources/EmailTemplateDatasource";
import IEmailTemplateRepository from "@emails/Domain/Repositories/IEmailTemplateRepository";
import GetAllTemplatesUseCaseImpl from "@emails/Admin/Application/UseCases/GetAllTemplates/GetAllTemplatesUseCaseImpl";
import EmailTemplateRepositoryImpl from "@emails/Admin/Data/Repositories/EmailTemplateRepositoryImpl";
import { IGetAllTemplatesUseCase } from "@emails/Admin/Application/UseCases/GetAllTemplates/IGetAllTemplatesUseCase";


const datasource: EmailTemplateDatasource = new EmailTemplateDatasource();
const repository: IEmailTemplateRepository = new EmailTemplateRepositoryImpl(datasource);
const GetAllTemplatesUseCase: IGetAllTemplatesUseCase = new GetAllTemplatesUseCaseImpl(repository);

export default GetAllTemplatesUseCase;
