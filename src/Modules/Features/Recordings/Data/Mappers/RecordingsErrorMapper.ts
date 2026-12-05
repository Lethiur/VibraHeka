import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";
import { RecordingsApiErrors } from "@recordings/Data/Errors/RecordingsApiErrors";

export const RECORDINGS_API_ERROR_MAP: Partial<Record<string, RecordingsErrors>> = {
    [RecordingsApiErrors.UNAUTHORIZED]: RecordingsErrors.UNAUTHORIZED,
    [RecordingsApiErrors.NETWORK_ERROR]: RecordingsErrors.NETWORK_ERROR,
    [RecordingsApiErrors.INVALID_FORM]: RecordingsErrors.UPLOAD_FAILED,
    [RecordingsApiErrors.UNKNOWN_ERROR]: RecordingsErrors.GENERAL_ERROR,
    [RecordingsApiErrors.UNEXPECTED_SERVER_ERROR]: RecordingsErrors.UNEXPECTED_SERVER_ERROR,
    [RecordingsApiErrors.NOT_FOUND]: RecordingsErrors.NOT_FOUND,
    [RecordingsApiErrors.RECORDING_NOT_FOUND]: RecordingsErrors.NOT_FOUND,
    [RecordingsApiErrors.INVALID_RECORDING_ID]: RecordingsErrors.INVALID_RECORDING_ID,
    [RecordingsApiErrors.ONLY_FOR_SUBSCRIBERS]: RecordingsErrors.ONLY_FOR_SUBSCRIBERS,
    [RecordingsApiErrors.RECORDING_DELETE_FAILED]: RecordingsErrors.DELETE_FAILED,
    [RecordingsApiErrors.RECORDING_PERSISTENCE_FAILED]: RecordingsErrors.PERSISTENCE_FAILED,
    [RecordingsApiErrors.RECORDING_INVALID_NAME]: RecordingsErrors.INVALID_NAME,
    [RecordingsApiErrors.RECORDING_INVALID_DESCRIPTION]: RecordingsErrors.INVALID_DESCRIPTION,
    [RecordingsApiErrors.RECORDING_INVALID_TYPE]: RecordingsErrors.INVALID_TYPE,
    [RecordingsApiErrors.RECORDING_INVALID_TIER]: RecordingsErrors.INVALID_TIER,
    [RecordingsApiErrors.RECORDING_INVALID_FILE]: RecordingsErrors.INVALID_FILE,
    [RecordingsApiErrors.RECORDING_UPLOAD_FAILED]: RecordingsErrors.UPLOAD_FAILED,
    [RecordingsApiErrors.RECORDING_URL_GENERATION_FAILED]: RecordingsErrors.URL_GENERATION_FAILED,
    [RecordingsApiErrors.CATALOG_NOT_FOUND]: RecordingsErrors.NOT_FOUND,
    [RecordingsApiErrors.CATALOG_UPDATE_FAILED]: RecordingsErrors.UPDATE_FAILED,
};

export function mapRecordingsApiError(code: string, fallback: RecordingsErrors): RecordingsErrors {
    return RECORDINGS_API_ERROR_MAP[code] ?? fallback;
}
