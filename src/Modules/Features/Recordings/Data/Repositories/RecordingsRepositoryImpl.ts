import { Result, ResultAsync } from "neverthrow";
import RecordingsDatasource from "@/Modules/Features/Recordings/Data/Datasources/RecordingsDatasource";
import { CreateRecordingEntity } from "@/Modules/Features/Recordings/Domain/Entities/CreateRecordingEntity";
import { RecordingEntity } from "@/Modules/Features/Recordings/Domain/Entities/RecordingEntity";
import { RecordingsErrors } from "@/Modules/Features/Recordings/Domain/Errors/RecordingsErrors";
import { IRecordingsRepository } from "@/Modules/Features/Recordings/Domain/Repositories/IRecordingsRepository";
import AddRecordingResponse from "@/Modules/Features/Recordings/Domain/Entities/AddRecordingResponse";
import RecordingMapper from "@/Modules/Features/Recordings/Data/Mappers/RecordingMapper";

export default class RecordingsRepositoryImpl implements IRecordingsRepository {
    constructor(
        private readonly Datasource: RecordingsDatasource = new RecordingsDatasource(),
        private readonly Mapper: RecordingMapper = new RecordingMapper()
    ) {
    }

    public async UploadRecordingVideo(url: string, data: File, onProgress?: (progress: number) => void): Promise<Result<void, RecordingsErrors>> {
        const result = await this.Datasource.UploadRecordingVideo(url, data, onProgress);
        return result.mapErr(() => RecordingsErrors.UPLOAD_FAILED);
    }

    public async UploadRecording(data: CreateRecordingEntity): Promise<Result<AddRecordingResponse, RecordingsErrors>> {
        const request = this.Mapper.ToCreateRequest(data);
        const resultAsync = await this.Datasource.UploadRecording(request);
        return resultAsync
            .map((dto) => this.Mapper.ToAddRecordingResponse(dto))
            .mapErr((error) => this.Mapper.ToError(error, RecordingsErrors.GENERAL_ERROR));
    }

    public async GetRecordings(): Promise<Result<RecordingEntity[], RecordingsErrors>> {
        const result = await this.Datasource.GetRecordings();

        return result
            .map((response): RecordingEntity[] => response.recordings.map((dto) => this.Mapper.ToDomain(dto)))
            .mapErr((error) => this.Mapper.ToError(error, RecordingsErrors.LIST_FAILED));
    }

    public async DeleteRecording(id: string): Promise<Result<void, RecordingsErrors>> {
        return ResultAsync.fromPromise(this.Datasource.DeleteRecording(id), () => RecordingsErrors.DELETE_FAILED)
            .andThen((result) => result)
            .mapErr((error) => this.Mapper.ToError(error, RecordingsErrors.DELETE_FAILED));
    }

    public async ActivateRecording(id: string): Promise<Result<void, RecordingsErrors>> {
        return ResultAsync.fromPromise(
            this.Datasource.ChangeRecordingVisibility(this.Mapper.ToModifyVisibilityRequest(id, true)),
            () => RecordingsErrors.TOGGLE_STATUS_FAILED,
        )
            .andThen((result) => result)
            .mapErr((error) => this.Mapper.ToError(error, RecordingsErrors.TOGGLE_STATUS_FAILED));
    }

    public async DeactivateRecording(id: string): Promise<Result<void, RecordingsErrors>> {
        return ResultAsync.fromPromise(
            this.Datasource.ChangeRecordingVisibility(this.Mapper.ToModifyVisibilityRequest(id, false)),
            () => RecordingsErrors.TOGGLE_STATUS_FAILED,
        )
            .andThen((result) => result)
            .mapErr((error) => this.Mapper.ToError(error, RecordingsErrors.TOGGLE_STATUS_FAILED));
    }
}
