import { ICreateTemplateSkeletonUseCase } from "@emails/Admin/Application/UseCases/CreateTemplateEskeleton/ICreateTemplateSkeletonUseCase";
import EmailTemplateDatasource from "@emails/Admin/Data/Datasources/EmailTemplateDatasource";
import EmailTemplateRepositoryImpl from "@emails/Admin/Data/Repositories/EmailTemplateRepositoryImpl";
import IEmailTemplateRepository from "@emails/Domain/Repositories/IEmailTemplateRepository";
import CreateTemplateSkeletonUseCaseImpl from "@emails/Admin/Application/UseCases/CreateTemplateEskeleton/CreateTemplateSkeletonUseCaseImpl";
import CreateTemplateSkeletonValidator from "@emails/Admin/Application/Validators/CreateTemplateSkeletonValidator";


const datasource: EmailTemplateDatasource = new EmailTemplateDatasource();
const repository: IEmailTemplateRepository = new EmailTemplateRepositoryImpl(datasource);
const CreateTemplateSkeletonUseCase: ICreateTemplateSkeletonUseCase = new CreateTemplateSkeletonUseCaseImpl(repository, new CreateTemplateSkeletonValidator());

export default CreateTemplateSkeletonUseCase;