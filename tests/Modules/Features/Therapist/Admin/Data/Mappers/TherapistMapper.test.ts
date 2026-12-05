import TherapistMapper from "@therapist/Admin/Data/Mappers/TherapistMapper";
import { TherapistAPIErrors } from "@therapist/Admin/Data/Errors/TherapistAPIErrors";
import { TherapistsErrors } from "@therapist/Domain/Errors/TherapistsErrors";

describe("TherapistMapper", () => {
    it("maps US-018 to the email-too-long domain error", () => {
        expect(new TherapistMapper().ToError(TherapistAPIErrors.EMAIL_TOO_LONG)).toBe(
            TherapistsErrors.EMAIL_TOO_LONG
        );
    });
});
