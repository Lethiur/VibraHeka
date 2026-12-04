import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ChangePasswordModal from "@users/Presentation/Components/Organisms/ChangePasswordModal/ChangePasswordModal";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";

const mockShowNotification = jest.fn();

jest.mock("react-i18next", () => ({
    useTranslation: () => ({
        t: (key: string, options?: { defaultValue?: string }) =>
            key === "errors.profile.E-999"
                ? "Ha ocurrido un error inesperado. Inténtalo nuevamente."
                : options?.defaultValue ?? key,
    }),
}));

jest.mock("@users/Presentation/Hooks/UseChangePassword", () => ({
    __esModule: true,
    default: () => ({
        ChangePassword: jest.fn(),
        loading: false,
        formErrors: {},
        error: "E-999",
        success: false,
    }),
}));

jest.mock("@core/Presentation/Hooks/UseToast", () => ({
    UseToast: () => ({ ShowNotification: mockShowNotification }),
}));

describe("ChangePasswordModal", () => {
    beforeEach(() => {
        mockShowNotification.mockClear();
    });

    it("shows the generic translated error when change-password returns E-999", () => {
        render(
            <MemoryRouter>
                <ChangePasswordModal show={true} onHide={jest.fn()} />
            </MemoryRouter>
        );

        expect(mockShowNotification).toHaveBeenCalledWith(
            "Error",
            "Ha ocurrido un error inesperado. Inténtalo nuevamente.",
            NotificationVariant.Error
        );
    });
});
