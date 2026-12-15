import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import AdminLayout from "@core/Presentation/Layouts/AdminLayout";

jest.mock("react-i18next", () => ({
    useTranslation: () => ({ t: (key: string) => key }),
}));

describe("AdminLayout", () => {
    it("shows the users entry in the shared mobile and sidebar navigation", () => {
        render(
            <MemoryRouter>
                <AdminLayout />
            </MemoryRouter>,
        );

        const usersLinks = screen.getAllByRole("link", { name: /pages\.admin\.nav\.users/ });
        expect(usersLinks).toHaveLength(2);
        usersLinks.forEach((link) => expect(link).toHaveAttribute("href", "/admin/users"));
    });
});
