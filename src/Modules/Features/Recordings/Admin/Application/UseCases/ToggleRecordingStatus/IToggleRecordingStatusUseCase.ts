import { Result } from "neverthrow";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

export interface IToggleRecordingStatusUseCase {
    Execute(id: string, activate: boolean): Promise<Result<void, RecordingsErrors>>;
}