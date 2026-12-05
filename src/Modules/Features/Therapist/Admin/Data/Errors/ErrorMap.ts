import {TherapistsErrors} from "@therapist/Domain/Errors/TherapistsErrors";
import { TherapistAPIErrors } from "./TherapistAPIErrors";

export const API_ERROR_MAP : Record<TherapistAPIErrors, TherapistsErrors> = {
    [TherapistAPIErrors.NOT_AUTHORIZED]: TherapistsErrors.NOT_AUTHORIZED,
    [TherapistAPIErrors.EMAIL_TOO_LONG]: TherapistsErrors.EMAIL_TOO_LONG,
}