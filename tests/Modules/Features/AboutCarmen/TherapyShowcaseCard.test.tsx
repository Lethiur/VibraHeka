import { render, screen } from "@testing-library/react";
import i18n from "@core/i18n/i18n";
import TherapyShowcaseCard from "@/Modules/Features/AboutCarmen/Presentation/Components/Molecules/TherapyShowcaseCard/TherapyShowcaseCard";
import { CARMEN_THERAPIES, CarmenTherapy } from "@/Modules/Features/AboutCarmen/Data/CarmenContent";

describe("TherapyShowcaseCard", () => {
    it.each(CARMEN_THERAPIES)(
        "renders translated title, paragraphs, benefits and approximate duration for $id",
        (therapy) => {
            const { container } = render(<TherapyShowcaseCard therapy={therapy} />);

            const translatedTitle = i18n.t(therapy.titleKey);
            expect(translatedTitle).not.toBe(therapy.titleKey);
            expect(screen.getByRole("heading", { level: 3, name: translatedTitle })).toBeInTheDocument();

            for (const paragraphKey of therapy.summaryParagraphKeys) {
                const translatedParagraph = i18n.t(paragraphKey);
                expect(translatedParagraph).not.toBe(paragraphKey);
                expect(screen.getByText(translatedParagraph)).toBeInTheDocument();
            }

            expect(screen.getByText("Beneficios principales")).toBeInTheDocument();

            for (const benefitKey of therapy.benefitKeys) {
                const translatedBenefit = i18n.t(benefitKey);
                expect(translatedBenefit).not.toBe(benefitKey);
                expect(screen.getByText(translatedBenefit)).toBeInTheDocument();
            }

            const translatedDuration = i18n.t(therapy.durationKey);
            expect(translatedDuration).not.toBe(therapy.durationKey);
            expect(screen.getByText(`Duración aproximada: ${translatedDuration}`)).toBeInTheDocument();
            expect(container.textContent).not.toContain("pages.about_carmen.");
        },
    );

    it("applies custom className and handles empty edge-case lists safely", () => {
        const minimalTherapy: CarmenTherapy = {
            id: "test-therapy",
            titleKey: "Terapia de prueba",
            summaryParagraphKeys: [],
            benefitKeys: [],
            durationKey: "45 minutos",
            iconKey: "compass",
        };

        const { container } = render(
            <TherapyShowcaseCard therapy={minimalTherapy} className="custom-therapy-card" />,
        );

        const article = container.querySelector("article");
        expect(article).toHaveClass("vh-surface-card", "therapy-showcase-card", "custom-therapy-card");
        expect(screen.getByRole("heading", { level: 3, name: "Terapia de prueba" })).toBeInTheDocument();
        expect(screen.getByText("Duración aproximada: 45 minutos")).toBeInTheDocument();
        expect(screen.queryAllByRole("listitem")).toHaveLength(0);
        expect(container.textContent).not.toContain("pages.about_carmen.");
    });
});
