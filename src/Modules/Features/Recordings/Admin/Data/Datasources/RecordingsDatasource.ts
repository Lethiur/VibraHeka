import BackendDatasource from "@core/Data/Datasources/BackendDatasource";
import { Result } from "neverthrow";
import {
    AdminRecordingsApi,
    Configuration,
    GetRecordingDownloadUrlResponse,
    GetRecordingsResponse,
    RecordingsApi,
} from "@/Generated/api/recordings";
import { BASE_PATH } from "@/Generated/api/recordings/base.ts";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys.ts";

export default class RecordingsDatasource extends BackendDatasource {
    private readonly Api: RecordingsApi;
    private readonly DownloadApi: AdminRecordingsApi;

    constructor() {
        super();
        const config = new Configuration({
            accessToken: () => this.StorageService.getString(STORAGE_KEYS.AUTH_TOKEN) || "",
        });
        this.Api = new RecordingsApi(config, BASE_PATH, this.AxiosInstance);
        this.DownloadApi = new AdminRecordingsApi(config, BASE_PATH, this.AxiosInstance);
    }

    public async GetRecordings(): Promise<Result<GetRecordingsResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.getAllRecordings());
    }

    public async GetRecordingUrl(recordingId: string): Promise<Result<GetRecordingDownloadUrlResponse, string>> {
        return this.PerformAndUnwrap(() => this.DownloadApi.getRecordingDownloadUrl(recordingId));
    }
}
