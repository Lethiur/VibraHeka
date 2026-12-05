import { AuthErrorCodes } from "@auth/Domain/Errors/AuthErrorCodes";
import { handleAuthUnauthorized } from "@auth/Presentation/Utils/AuthUnauthorizedHandler";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { es } from "@core/i18n/locales/es";

describe("HandleAuthUnauthorized", () => {
    it("shows a generic translated message for E-999 refresh failures before logout", () => {
        const showNotification = jest.fn();
        const logout = jest.fn();
        const translations: Record<string, string> = {
            "errors.title": es.translation.errors.title,
            [`errors.auth.${AuthErrorCodes.UNEXPECTED_SERVER_ERROR}`]:
                es.translation.errors.auth[AuthErrorCodes.UNEXPECTED_SERVER_ERROR],
        };

        handleAuthUnauthorized(
            new CustomEvent("auth:unauthorized", {
                detail: { errorCode: AuthErrorCodes.UNEXPECTED_SERVER_ERROR },
            }),
            {
                logout,
                showNotification,
                translate: (key) => translations[key] ?? key,
            }
        );

        expect(showNotification).toHaveBeenCalledWith(
            "Error",
            "Ha ocurrido un error inesperado, por favor intenta nuevamente.",
            NotificationVariant.Error
        );
        expect(logout).toHaveBeenCalledTimes(1);
    });

    it("does not display an unexpected-error message for ordinary unauthorized events", () => {
        const showNotification = jest.fn();
        const logout = jest.fn();

        handleAuthUnauthorized(new Event("auth:unauthorized"), {
            logout,
            showNotification,
            translate: (key) => key,
        });

        expect(showNotification).not.toHaveBeenCalled();
        expect(logout).toHaveBeenCalledTimes(1);
    });
});
