import { Result } from "neverthrow";
import { CreateRecordingEntity } from "@recordings/Domain/Entities/CreateRecordingEntity";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { UpdateRecordingEntity } from "@recordings/Domain/Entities/UpdateRecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";
import AddRecordingResponse from "@recordings/Domain/Entities/AddRecordingResponse";

export interface IRecordingsRepository {
    UploadRecording(data: CreateRecordingEntity): Promise<Result<AddRecordingResponse, RecordingsErrors>>;
    UploadRecordingVideo(url: string, data: File, onProgress?: (progress: number) => void) : Promise<Result<void, RecordingsErrors>>;
    GetRecordings(): Promise<Result<RecordingEntity[], RecordingsErrors>>;
    UpdateRecording(data: UpdateRecordingEntity): Promise<Result<void, RecordingsErrors>>;
    DeleteRecording(id: string): Promise<Result<void, RecordingsErrors>>;
    ActivateRecording(id: string): Promise<Result<void, RecordingsErrors>>;
    DeactivateRecording(id: string): Promise<Result<void, RecordingsErrors>>;
}
