import { AuthErrorCodes } from "@auth/Domain/Errors/AuthErrorCodes";
import { INotificationProvider, NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";

interface UnauthorizedHandlerDependencies {
    logout: () => void;
    showNotification: INotificationProvider["ShowNotification"];
    translate: (key: string) => string;
}

export function handleAuthUnauthorized(
    event: Event,
    { logout, showNotification, translate }: UnauthorizedHandlerDependencies
): void {
    const errorCode = (event as CustomEvent<{ errorCode?: string }>).detail?.errorCode;
    if (errorCode === AuthErrorCodes.UNEXPECTED_SERVER_ERROR) {
        showNotification(
            translate("errors.title"),
            translate(`errors.auth.${errorCode}`),
            NotificationVariant.Error
        );
    }

    logout();
}
