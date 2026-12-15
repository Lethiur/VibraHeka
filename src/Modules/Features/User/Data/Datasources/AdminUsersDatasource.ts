import BackendDatasource from "@core/Data/Datasources/BackendDatasource";
import { Result } from "neverthrow";
import { AdminUserPageResponse, AdminUsersApi, Configuration } from "@/Generated/api/users";
import { BASE_PATH } from "@/Generated/api/users/base";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys";

export default class AdminUsersDatasource extends BackendDatasource {
    private readonly Api: AdminUsersApi;

    constructor() {
        super();
        const config = new Configuration({
            accessToken: () => this.StorageService.getString(STORAGE_KEYS.AUTH_TOKEN) || "",
        });
        this.Api = new AdminUsersApi(config, BASE_PATH, this.AxiosInstance);
    }

    public async GetUsersPage(
        limit: number,
        continuationToken?: string,
        search?: string,
    ): Promise<Result<AdminUserPageResponse, string>> {
        const normalizedSearch = search?.trim() || undefined;
        return this.PerformAndUnwrap(() => this.Api.adminGetAllUsers(limit, continuationToken, normalizedSearch));
    }
}
