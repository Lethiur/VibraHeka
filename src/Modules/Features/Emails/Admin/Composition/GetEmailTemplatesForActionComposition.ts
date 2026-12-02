import GetTemplatesForActionUseCaseImpl from "@emails/Admin/Application/UseCases/GetTemplatesForAction/GetTemplatesForActionUseCaseImpl";
import EmailTemplateSettingsRepositoryImpl from "@emails/Admin/Data/Repositories/EmailTemplateSettingsRepositoryImpl";
import EmailTemplatesSettingsDatasource from "@emails/Admin/Data/Datasources/EmailTemplatesSettingsDatasource";



const datasource: EmailTemplatesSettingsDatasource = new EmailTemplatesSettingsDatasource();
const repository: EmailTemplateSettingsRepositoryImpl = new EmailTemplateSettingsRepositoryImpl(datasource);
const GetTemplatesForActionUseCase: GetTemplatesForActionUseCaseImpl = new GetTemplatesForActionUseCaseImpl(repository);

export default GetTemplatesForActionUseCase;