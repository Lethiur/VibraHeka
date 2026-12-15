import TherapistMapper from "@therapist/Admin/Data/Mappers/TherapistMapper";
import { TherapistsErrors } from "@therapist/Domain/Errors/TherapistsErrors";
import { es } from "@core/i18n/locales/es";

describe("TherapistMapper", () => {
    const mapper = new TherapistMapper();

    it("maps US-018 to the email-too-long domain error", () => {
        expect(mapper.ToError("US-018")).toBe(TherapistsErrors.EMAIL_TOO_LONG);
        expect(es.translation.errors.therapists[TherapistsErrors.EMAIL_TOO_LONG]).toBeDefined();
    });

    it.each([
        ["NOT_AUTHORIZED", TherapistsErrors.NOT_AUTHORIZED],
        ["UNAUTHORIZED", TherapistsErrors.UNAUTHORIZED],
        ["US-018", TherapistsErrors.EMAIL_TOO_LONG],
        ["E-999", TherapistsErrors.UNEXPECTED_SERVER_ERROR],
    ])("maps %s to %s with Spanish translation", (code, expected) => {
        expect(mapper.ToError(code, TherapistsErrors.GENERAL_ERROR)).toBe(expected);
        expect(es.translation.errors.therapists[expected]).toBeDefined();
    });

    it("returns fallback for unknown codes", () => {
        expect(mapper.ToError("UNKNOWN-CODE", TherapistsErrors.GENERAL_ERROR)).toBe(
            TherapistsErrors.GENERAL_ERROR
        );
    });
});
