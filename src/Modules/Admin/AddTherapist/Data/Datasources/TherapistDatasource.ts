import BackendDatasource from "@core/Data/Datasources/BackendDatasource";
import { Result } from "neverthrow";
import { TherapistAPIErrors } from "@admin/addTherapist/Data/Errors/TherapistAPIErrors";
import {
    AdminGetAllTherapists200ResponseInner,
    AdminUsersApi,
    Configuration,
    CreateTherapistRequest,
    CreateTherapistResponse
} from "@/Generated/api/users";
import { BASE_PATH } from "@/Generated/api/users/base.ts";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys.ts";

/**
 * TherapistDatasource class is responsible for fetching therapist data
 * from the API and providing structured responses.
 * This class extends BackendDatasource to utilize common API interaction methods.
 */
export default class TherapistDatasource extends BackendDatasource {

    private readonly Api: AdminUsersApi;

    constructor() {
        super();
        const config: Configuration = new Configuration({
            accessToken: () => this.StorageService.getString(STORAGE_KEYS.AUTH_TOKEN) || ''
        });
        this.Api = new AdminUsersApi(config, BASE_PATH, this.AxiosInstance);
    }

    /**
     * Fetches a list of all therapists from the server.
     *
     * @return {Promise<Result<AdminGetAllTherapists200ResponseInner[], TherapistAPIErrors>>} A promise that resolves with a result containing either:
     * - An array of therapist DTO objects if the operation is successful.
     * - A TherapistAPIErrors object if an error occurs during the operation.
     */
    public async GetAllTherapists(): Promise<Result<AdminGetAllTherapists200ResponseInner[], TherapistAPIErrors>> {
        const result = await this.PerformAndUnwrap(() => this.Api.adminGetAllTherapists());
        return result.mapErr(e => e as TherapistAPIErrors);
    }

    /**
     * Creates a new therapist using the provided data.
     *
     * @param {CreateTherapistRequest} data - The data required to create a therapist.
     * @return {Promise<Result<CreateTherapistResponse, TherapistAPIErrors>>} A promise that resolves to a result containing either the created therapist response or an error of type TherapistAPIErrors.
     */
    public async CreateTherapist(data: CreateTherapistRequest): Promise<Result<CreateTherapistResponse, TherapistAPIErrors>> {
        const result = await this.PerformAndUnwrap(() => this.Api.adminCreateTherapist(data));
        return result.mapErr(e => e as TherapistAPIErrors);
    }
}