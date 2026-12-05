import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Verification from "@auth/Presentation/pages/Verification/Verification";

jest.mock("react-i18next", () => ({
    useTranslation: () => ({
        t: (key: string, options?: { defaultValue?: string }) =>
            key === "errors.auth.E-999"
                ? "Ha ocurrido un error inesperado, por favor intenta nuevamente."
                : options?.defaultValue ?? key,
    }),
}));

jest.mock("@auth/Presentation/Hooks/useVerifyUser", () => ({
    __esModule: true,
    default: () => ({
        loading: false,
        verifyUser: jest.fn(),
        error: "E-999",
    }),
}));

jest.mock("@auth/Presentation/Hooks/useResendVerificationCode", () => ({
    __esModule: true,
    default: () => ({
        HandleResendVerificationCode: jest.fn(),
        loading: false,
        error: null,
    }),
}));

jest.mock("@auth/Presentation/Hooks/useLoginUser.ts", () => ({
    __esModule: true,
    default: () => ({
        loading: false,
        loginUser: jest.fn(),
        error: null,
    }),
}));

jest.mock("@core/Presentation/Hooks/UseLocalStorage", () => ({
    __esModule: true,
    default: () => ({ getString: jest.fn(() => null) }),
}));

jest.mock("@core/Presentation/Components/molecules/CooldownButton/CooldownButton", () => ({
    __esModule: true,
    default: () => null,
}));

describe("Verification", () => {
    it("renders a generic translated message when verification returns E-999", () => {
        render(
            <MemoryRouter initialEntries={["/verify?token=verification-token"]}>
                <Verification />
            </MemoryRouter>
        );

        expect(
            screen.getByText("Ha ocurrido un error inesperado, por favor intenta nuevamente.")
        ).toBeInTheDocument();
        expect(screen.queryByText("E-999")).not.toBeInTheDocument();
    });
});
