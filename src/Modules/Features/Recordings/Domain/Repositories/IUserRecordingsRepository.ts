import {RecordingsErrors} from "@recordings/Domain/Errors/RecordingsErrors";
import {RecordingEntity} from "@recordings/Domain/Entities/RecordingEntity";
import {Result} from "neverthrow";

export default interface IRecordingsRepository {
    
    GetRecordings(): Promise<Result<RecordingEntity[], RecordingsErrors>>
    
    GetRecordingUrl(recordingId: string): Promise<Result<string, RecordingsErrors>>
}