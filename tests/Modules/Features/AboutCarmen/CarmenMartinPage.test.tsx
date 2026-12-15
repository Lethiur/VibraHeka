import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import i18n from "@core/i18n/i18n";
import CarmenMartinPage from "@/Modules/Features/AboutCarmen/Presentation/Pages/CarmenMartinPage/CarmenMartinPage";
import {
    CARMEN_HIGHLIGHTS,
    CARMEN_PROFILE,
    CARMEN_THERAPIES,
} from "@/Modules/Features/AboutCarmen/Data/CarmenContent";

function renderCarmenPage() {
    return render(
        <MemoryRouter initialEntries={["/carmen-martin"]}>
            <Routes>
                <Route path="/carmen-martin" element={<CarmenMartinPage />} />
                <Route path="/subscripcion/como-funciona" element={<div>Página cómo funciona</div>} />
                <Route path="/actividades" element={<div>Página actividades</div>} />
            </Routes>
        </MemoryRouter>,
    );
}

describe("CarmenMartinPage", () => {
    it("renders the hero with translated Carmen Martín copy, alt, badge and highlights", () => {
        const { container } = renderCarmenPage();

        expect(screen.getByRole("heading", { level: 1, name: "Carmen Martín" })).toBeInTheDocument();
        expect(screen.getByText(i18n.t(CARMEN_PROFILE.roleKey))).toBeInTheDocument();
        expect(screen.getByText(i18n.t(CARMEN_PROFILE.heroSummaryKey))).toBeInTheDocument();
        expect(screen.getByAltText("Carmen Martín en el santuario luminoso de VibraHeka")).toBeInTheDocument();
        expect(screen.getAllByText(i18n.t(CARMEN_PROFILE.imageBadgeKey)).length).toBeGreaterThanOrEqual(1);

        for (const highlight of CARMEN_HIGHLIGHTS) {
            const label = i18n.t(highlight.labelKey);
            expect(label).not.toBe(highlight.labelKey);
            expect(screen.getAllByText(label).length).toBeGreaterThanOrEqual(1);
        }

        expect(container.textContent).not.toContain("pages.about_carmen.");
    });

    it("renders Carmen's story section with her translated guiding quote and image alt", () => {
        renderCarmenPage();

        expect(screen.getByRole("heading", { name: /Escuchar el cuerpo para volver a fluir/i })).toBeInTheDocument();
        expect(screen.getByAltText("Retrato editorial de Carmen Martín, terapeuta corporal y energética")).toBeInTheDocument();
        expect(screen.getByText("Cuando la energía fluye, el cuerpo recuerda su propio equilibrio.")).toBeInTheDocument();
    });

    it("renders the presentation video section with translated aria-label and expected src", () => {
        const { container } = renderCarmenPage();

        expect(screen.getByRole("region", { name: "Presentación en vídeo de Carmen Martín" })).toBeInTheDocument();
        expect(screen.getByRole("heading", { name: "Conoce su voz y su mirada" })).toBeInTheDocument();

        const videoElement = container.querySelector("video");
        expect(videoElement).toBeInTheDocument();
        expect(videoElement).toHaveAttribute("src", CARMEN_PROFILE.videoUrl);
    });

    it("renders all three therapies with translated benefits, banner alt and 60 minutos duration", () => {
        renderCarmenPage();

        expect(screen.getByRole("heading", { name: "Mis métodos y terapias" })).toBeInTheDocument();
        expect(
            screen.getByText(
                "La base sobre la que construyo cada sesión, directo y programa de acompañamiento en VibraHeka:",
            ),
        ).toBeInTheDocument();
        expect(
            screen.getByAltText("Sesión terapéutica corporal y energética guiada por Carmen Martín"),
        ).toBeInTheDocument();

        for (const therapy of CARMEN_THERAPIES) {
            expect(screen.getByRole("heading", { level: 3, name: i18n.t(therapy.titleKey) })).toBeInTheDocument();
            for (const benefitKey of therapy.benefitKeys) {
                expect(screen.getByText(i18n.t(benefitKey))).toBeInTheDocument();
            }
        }

        expect(screen.getAllByText("Duración aproximada: 60 minutos")).toHaveLength(3);
    });

    it("renders links and CTAs to #terapias, /actividades and navigates to /subscripcion/como-funciona", async () => {
        const user = userEvent.setup();
        renderCarmenPage();

        const therapiesAnchor = screen.getByRole("link", { name: /Explorar sus terapias/i });
        expect(therapiesAnchor).toHaveAttribute("href", "#terapias");

        const activitiesLink = screen.getByRole("link", {
            name: /Ver agenda de actividades en directo/i,
        });
        expect(activitiesLink).toHaveAttribute("href", "/actividades");

        const startTrialButtons = screen.getAllByRole("button", { name: /Empezar 14 días gratis/i });
        expect(startTrialButtons.length).toBeGreaterThanOrEqual(2);

        await user.click(startTrialButtons[0]);
        expect(screen.getByText("Página cómo funciona")).toBeInTheDocument();
    });
});
