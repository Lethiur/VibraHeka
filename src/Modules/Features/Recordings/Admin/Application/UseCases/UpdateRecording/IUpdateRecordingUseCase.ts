import { Result } from "neverthrow";
import { UpdateRecordingEntity } from "@recordings/Domain/Entities/UpdateRecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

export interface IUpdateRecordingUseCase {
    Execute(data: UpdateRecordingEntity): Promise<Result<void, RecordingsErrors>>;
}
