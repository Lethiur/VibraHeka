import BackendDatasource from "@core/Data/Datasources/BackendDatasource";
import { Result } from "neverthrow";
import {
    AdminEmailTemplatesApi,
    Configuration,
    GetEmailTemplateContentResponse,
} from "@/Generated/api/emailtemplates";
import { BASE_PATH } from "@/Generated/api/emailtemplates/base.ts";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys.ts";

/**
 * Datasource for email template content.
 */
export default class EmailTemplateContentDatasource extends BackendDatasource {
    private readonly Api: AdminEmailTemplatesApi;

    constructor() {
        super();
        const config = new Configuration({
            accessToken: () => this.StorageService.getString(STORAGE_KEYS.AUTH_TOKEN) || "",
        });
        this.Api = new AdminEmailTemplatesApi(config, BASE_PATH, this.AxiosInstance);
    }

    /**
     * Gets the content of an email template.
     * @param templateID The ID of the email template.
     * @returns A promise that resolves to a `Result` object containing either the email template content response or an error message.
     */
    public async GetEmailTemplateContent(templateID: string): Promise<Result<GetEmailTemplateContentResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.getEmailTemplateContent(templateID));
    }
}
