import { AuthErrorCodes } from "@auth/Domain/Errors/AuthErrorCodes";
import { parseErrorCode } from "@core/Domain/Errors/ParseErrorCode";
import { ProfileErrors } from "@users/Domain/Errors/ProfileErrors";
import { es } from "@core/i18n/locales/es";

describe("AuthErrorCodes", () => {
    it("maps backend US-013 to the authorization error and translated message", () => {
        expect(parseErrorCode(AuthErrorCodes, "US-013", AuthErrorCodes.UNKNOWN_ERROR)).toBe(
            AuthErrorCodes.NOT_AUTHORIZED
        );
        expect(es.translation.errors.auth[AuthErrorCodes.NOT_AUTHORIZED]).toBe(
            "No tienes autorización para realizar esta acción."
        );
    });

    it("keeps E-999 as the generic translated authentication error", () => {
        expect(parseErrorCode(AuthErrorCodes, "E-999", AuthErrorCodes.UNKNOWN_ERROR)).toBe(
            AuthErrorCodes.UNEXPECTED_SERVER_ERROR
        );
        expect(es.translation.errors.auth[AuthErrorCodes.UNEXPECTED_SERVER_ERROR]).toBe(
            "Ha ocurrido un error inesperado, por favor intenta nuevamente."
        );
        expect(es.translation.errors.profile[ProfileErrors.UNEXPECTED_SERVER_ERROR]).toBe(
            "Ha ocurrido un error inesperado. Inténtalo nuevamente."
        );
    });

    it("falls back to UNKNOWN_ERROR for unrecognized codes", () => {
        expect(parseErrorCode(AuthErrorCodes, "UNRECOGNIZED_CODE", AuthErrorCodes.UNKNOWN_ERROR)).toBe(
            AuthErrorCodes.UNKNOWN_ERROR
        );
    });
});
