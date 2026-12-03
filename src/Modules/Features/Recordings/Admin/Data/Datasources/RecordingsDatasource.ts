import BackendDatasource from "@core/Data/Datasources/BackendDatasource";
import { err, ok, Result } from "neverthrow";
import axios from "axios";
import {
    AdminGetRecordingResponse,
    AdminRecordingsApi,
    Configuration,
    CreateRecordingRequest,
    CreateRecordingResponse,
    ModifyRecordingVisibilityRequest,
    UpdateRecordingRequest,
} from "@/Generated/api/recordings";
import { BASE_PATH } from "@/Generated/api/recordings/base.ts";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys.ts";

export default class RecordingsDatasource extends BackendDatasource {
    private readonly Api: AdminRecordingsApi;

    constructor() {
        super();
        const config = new Configuration({
            accessToken: () => this.StorageService.getString(STORAGE_KEYS.AUTH_TOKEN) || "",
        });
        this.Api = new AdminRecordingsApi(config, BASE_PATH, this.AxiosInstance);
    }

    public async UploadRecordingVideo(url: string, file: File, onProgress?: (progress: number) => void): Promise<Result<void, string>> {
        try {
            await axios.put(url, file, {
                headers: {
                    "Content-Type": file.type || "application/octet-stream",
                },
                onUploadProgress: (progressEvent) => {
                    if (progressEvent.total && onProgress) {
                        const percent = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                        onProgress(percent);
                    }
                },
            });
            return ok(undefined);
        } catch (error) {
            console.error("Error uploading recording video:", error);
            return err("UPLOAD_FAILED");
        }
    }

    public async UploadRecording(data: CreateRecordingRequest): Promise<Result<CreateRecordingResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.adminCreateRecording(data));
    }

    public async GetRecordings(): Promise<Result<AdminGetRecordingResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.adminGetRecordings());
    }

    public async DeleteRecording(id: string): Promise<Result<void, string>> {
        return this.PerformAndUnwrap(() => this.Api.adminDeleteRecording(id));
    }

    public async ChangeRecordingVisibility(request: ModifyRecordingVisibilityRequest): Promise<Result<void, string>> {
        return this.PerformAndUnwrap(() => this.Api.adminUpdateRecording(request));
    }

    public async UpdateRecording(id: string, request: UpdateRecordingRequest): Promise<Result<void, string>> {
        return this.PerformAndUnwrap(() => this.Api.adminUpdateRecordingDetails(id, request));
    }
}
