import { Result } from "neverthrow";
import { CreateRecordingEntity } from "@recordings/Domain/Entities/CreateRecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

export interface IUploadRecordingUseCase {
    Execute(data: CreateRecordingEntity, onProgress: (progress: number) => void): Promise<Result<string, RecordingsErrors>>;
}

