import { AuthErrorCodes } from "@auth/Domain/Errors/AuthErrorCodes";
import { es } from "@core/i18n/locales/es";

describe("AuthErrorCodes", () => {
    it("maps backend US-013 to the authorization error and translated message", () => {
        expect(AuthErrorCodes.fromString("US-013")).toBe(AuthErrorCodes.NOT_AUTHORIZED);
        expect(es.translation.errors.auth[AuthErrorCodes.NOT_AUTHORIZED]).toBe(
            "No tienes autorización para realizar esta acción."
        );
    });
});
