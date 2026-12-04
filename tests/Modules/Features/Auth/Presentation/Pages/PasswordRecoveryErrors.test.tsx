import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ForgotPassword from "@auth/Presentation/pages/ForgotPassword/ForgotPassword";
import ResetPassword from "@auth/Presentation/pages/ResetPassword/ResetPassword";

jest.mock("react-i18next", () => ({
    useTranslation: () => ({
        t: (key: string, options?: { defaultValue?: string }) =>
            key === "errors.auth.E-999"
                ? "Ha ocurrido un error inesperado, por favor intenta nuevamente."
                : options?.defaultValue ?? key,
    }),
}));

jest.mock("@auth/Presentation/Hooks/useForgotPassword", () => ({
    __esModule: true,
    default: () => ({
        forgotPassword: jest.fn(),
        formErrors: {},
        clearFieldError: jest.fn(),
        error: "E-999",
        loading: false,
        success: false,
    }),
}));

jest.mock("@auth/Presentation/Hooks/useResetPassword", () => ({
    __esModule: true,
    default: () => ({
        ResetPassword: jest.fn(),
        formErrors: {},
        error: "E-999",
        loading: false,
        success: false,
    }),
}));

describe("Password recovery errors", () => {
    it("renders the generic translated error when forgot-password returns E-999", () => {
        render(
            <MemoryRouter>
                <ForgotPassword />
            </MemoryRouter>
        );

        expect(
            screen.getByText("Ha ocurrido un error inesperado, por favor intenta nuevamente.")
        ).toBeInTheDocument();
        expect(screen.queryByText("E-999")).not.toBeInTheDocument();
    });

    it("renders the generic translated error when reset-password returns E-999", () => {
        render(
            <MemoryRouter initialEntries={["/reset-password?token=reset-token"]}>
                <ResetPassword />
            </MemoryRouter>
        );

        expect(
            screen.getByText("Ha ocurrido un error inesperado, por favor intenta nuevamente.")
        ).toBeInTheDocument();
        expect(screen.queryByText("E-999")).not.toBeInTheDocument();
    });
});
