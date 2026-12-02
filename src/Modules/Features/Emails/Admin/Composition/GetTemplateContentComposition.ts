import EmailTemplateContentDatasource from "@emails/Admin/Data/Datasources/EmailTemplateContentDatasource";
import EmailTemplateFileDatasource from "@emails/Admin/Data/Datasources/EmailTemplateFileDatasource";
import IEmailTemplateContentRepository from "@emails/Domain/Repositories/IEmailTemplateContentRepository";
import EmailTemplateContentRepositoryImpl from "@emails/Admin/Data/Repositories/EmailTemplateContentRepositoryImpl";
import { IGetEmailTemplateContentUseCase } from "@emails/Admin/Application/UseCases/GetEmailTemplateContent/IGetEmailTemplateContentUseCase";
import GetEmailTemplateContentUseCaseImpl from "@emails/Admin/Application/UseCases/GetEmailTemplateContent/GetEmailTemplateContentUseCaseImpl";

const contentDatasource: EmailTemplateContentDatasource = new EmailTemplateContentDatasource();
const fileDatasource: EmailTemplateFileDatasource = new EmailTemplateFileDatasource();
const contentRepository: IEmailTemplateContentRepository = new EmailTemplateContentRepositoryImpl(contentDatasource, fileDatasource);
const getTemplateContentUseCase: IGetEmailTemplateContentUseCase = new GetEmailTemplateContentUseCaseImpl(contentRepository);

export default getTemplateContentUseCase;