import { Result } from "neverthrow";
import BackendDatasource from "@core/Data/Datasources/BackendDatasource";
import {
    AdminSettingsApi,
    Configuration,
    GetTemplateResponse,
    UpdateTemplateForActionRequest,
} from "@/Generated/api/settings";
import { BASE_PATH } from "@/Generated/api/settings/base.ts";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys.ts";

/**
 * Data source for email templates settings.
 */
export default class EmailTemplatesSettingsDatasource extends BackendDatasource {
    private readonly Api: AdminSettingsApi;

    constructor() {
        super();
        const config = new Configuration({
            accessToken: () => this.StorageService.getString(STORAGE_KEYS.AUTH_TOKEN) || "",
        });
        this.Api = new AdminSettingsApi(config, BASE_PATH, this.AxiosInstance);
    }

    /**
     * Gets the templates settings.
     * @returns {Promise<Result<GetTemplateResponse, string>>} The templates settings.
     */
    public async GetTemplatesSettings(): Promise<Result<GetTemplateResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.getAdminSettings());
    }

    /**
     * Saves the template for action.
     * @param {UpdateTemplateForActionRequest} request - The request object containing the template ID and action type.
     * @returns {Promise<Result<void, string>>} The result of the save operation.
     */
    public async SaveTemplateForAction(request: UpdateTemplateForActionRequest): Promise<Result<void, string>> {
        return this.PerformAndUnwrap(() => this.Api.updateAdminSettings(request));
    }
}
