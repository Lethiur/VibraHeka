
import EmailTemplateSettingsRepositoryImpl from "@emails/Admin/Data/Repositories/EmailTemplateSettingsRepositoryImpl";
import EmailTemplatesSettingsDatasource from "@emails/Admin/Data/Datasources/EmailTemplatesSettingsDatasource";
import ISaveTemplateForActionUseCase from "@emails/Admin/Application/UseCases/SaveTemplateForAction/ISaveTemplateForActionUseCase";
import SaveTemplateForActionUseCaseImpl from "@emails/Admin/Application/UseCases/SaveTemplateForAction/SaveTemplateForActionUseCaseImpl";
import IEmailTemplateSettingsRepository from "@emails/Domain/Repositories/IEmailTemplateSettingsRepository";


const datasource: EmailTemplatesSettingsDatasource = new EmailTemplatesSettingsDatasource();
const repository: IEmailTemplateSettingsRepository = new EmailTemplateSettingsRepositoryImpl(datasource);
const SaveTemplateForActionUseCase: ISaveTemplateForActionUseCase = new SaveTemplateForActionUseCaseImpl(repository);

export default SaveTemplateForActionUseCase;