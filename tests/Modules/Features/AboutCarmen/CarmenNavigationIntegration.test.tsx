import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@core/i18n/i18n";
import VHNavbar from "@core/Presentation/Components/organisms/NavBar/Navbar";
import Footer from "@core/Presentation/Components/organisms/Footer/Footer";
import LandingPage from "@landing/Presentation/Pages/Landing";
import { UserRoles } from "@auth/Domain/Enums/UserRoles";

describe("Carmen Martín navigation and landing integration", () => {
    it("places Carmen Martín link right after Inicio in VHNavbar", () => {
        render(
            <MemoryRouter>
                <VHNavbar isAuthenticated={false} onLogout={jest.fn()} role={UserRoles.User} />
            </MemoryRouter>,
        );

        const navLinks = screen.getAllByRole("link");
        const navLabels = navLinks.map((link) => link.textContent?.trim());

        const inicioIndex = navLabels.indexOf("Inicio");
        const carmenIndex = navLabels.indexOf("Carmen Martín");

        expect(inicioIndex).toBeGreaterThan(-1);
        expect(carmenIndex).toBe(inicioIndex + 1);
        expect(navLinks[carmenIndex]).toHaveAttribute("href", "/carmen-martin");
        expect(navLabels).not.toContain("components.navbar.carmen_martin");
    });

    it("includes Carmen Martín link inside the Plataforma column in Footer", () => {
        const { container } = render(
            <MemoryRouter>
                <Footer />
            </MemoryRouter>,
        );

        const footerLink = screen.getByRole("link", { name: "Carmen Martín" });
        expect(footerLink).toHaveAttribute("href", "/carmen-martin");
        expect(container.textContent).not.toContain("components.footer.carmen_martin");
    });

    it("presents Carmen Martín in LandingPage with translated copy and navigates to /carmen-martin on CTA click", async () => {
        const user = userEvent.setup();

        const { container } = render(
            <MemoryRouter initialEntries={["/"]}>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/carmen-martin" element={<div>Página Carmen Martín</div>} />
                </Routes>
            </MemoryRouter>,
        );

        expect(
            screen.getByRole("heading", { name: /Carmen Martín, el alma detrás de VibraHeka/i }),
        ).toBeInTheDocument();
        expect(
            screen.getByAltText("Carmen Martín, fundadora e impulsora de VibraHeka"),
        ).toBeInTheDocument();
        expect(
            screen.getByText("Creadora de VibraHeka y de la Fisioterapia Energética"),
        ).toBeInTheDocument();
        expect(container.textContent).not.toContain("pages.landing.carmen_section.");

        const ctaButton = screen.getByRole("button", { name: /Conoce a Carmen Martín/i });
        await user.click(ctaButton);

        expect(screen.getByText("Página Carmen Martín")).toBeInTheDocument();
    });
});
