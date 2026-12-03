import { RecordingsApiErrors } from "./RecordingsApiErrors";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

export const API_ERROR_MAP: Partial<Record<RecordingsApiErrors, RecordingsErrors>> = {
    [RecordingsApiErrors.UNAUTHORIZED]: RecordingsErrors.UNAUTHORIZED,
    [RecordingsApiErrors.NETWORK_ERROR]: RecordingsErrors.NETWORK_ERROR,
    [RecordingsApiErrors.INVALID_FORM]: RecordingsErrors.UPLOAD_FAILED,
    [RecordingsApiErrors.UNKNOWN_ERROR]: RecordingsErrors.GENERAL_ERROR,
    [RecordingsApiErrors.NOT_FOUND]: RecordingsErrors.NOT_FOUND,
    [RecordingsApiErrors.RECORDING_NOT_FOUND]: RecordingsErrors.NOT_FOUND,
    [RecordingsApiErrors.INVALID_RECORDING_ID]: RecordingsErrors.UPDATE_FAILED,
    [RecordingsApiErrors.RECORDING_INVALID_NAME]: RecordingsErrors.INVALID_NAME,
    [RecordingsApiErrors.RECORDING_INVALID_DESCRIPTION]: RecordingsErrors.INVALID_DESCRIPTION,
    [RecordingsApiErrors.RECORDING_INVALID_TYPE]: RecordingsErrors.INVALID_TYPE,
    [RecordingsApiErrors.RECORDING_INVALID_TIER]: RecordingsErrors.INVALID_TIER,
    [RecordingsApiErrors.CATALOG_NOT_FOUND]: RecordingsErrors.NOT_FOUND,
    [RecordingsApiErrors.CATALOG_UPDATE_FAILED]: RecordingsErrors.UPDATE_FAILED,
};
