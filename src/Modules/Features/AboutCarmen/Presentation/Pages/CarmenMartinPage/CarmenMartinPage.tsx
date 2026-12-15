import { ReactNode } from "react";
import { Container } from "react-bootstrap";
import { Award, HeartHandshake, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import PageHero from "@core/Presentation/Components/molecules/PageHero/PageHero";
import BotanicalDivider from "@core/Presentation/Components/atoms/BotanicalDivider/BotanicalDivider";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import CarmenStorySection from "@/Modules/Features/AboutCarmen/Presentation/Components/Organisms/CarmenStorySection/CarmenStorySection";
import CarmenVideoSection from "@/Modules/Features/AboutCarmen/Presentation/Components/Organisms/CarmenVideoSection/CarmenVideoSection";
import CarmenTherapiesSection from "@/Modules/Features/AboutCarmen/Presentation/Components/Organisms/CarmenTherapiesSection/CarmenTherapiesSection";
import CarmenCtaBand from "@/Modules/Features/AboutCarmen/Presentation/Components/Organisms/CarmenCtaBand/CarmenCtaBand";
import {
    CARMEN_HIGHLIGHTS,
    CARMEN_PROFILE,
    CarmenHighlightIconKey,
} from "@/Modules/Features/AboutCarmen/Data/CarmenContent";
import carmenHeroSanctuary from "@/Assets/Images/carmen-hero-sanctuary.jpg";
import "./CarmenMartinPage.scss";

const HIGHLIGHT_ICONS: Record<CarmenHighlightIconKey, ReactNode> = {
    award: <Award size={15} aria-hidden="true" />,
    sparkles: <Sparkles size={15} aria-hidden="true" />,
    "heart-handshake": <HeartHandshake size={15} aria-hidden="true" />,
};

/**
 * Página pública editorial de presentación de Carmen Martín como imagen y guía de VibraHeka.
 */
export default function CarmenMartinPage() {
    const { t } = useTranslation();

    const heroHighlights = CARMEN_HIGHLIGHTS.map((highlight) => ({
        icon: HIGHLIGHT_ICONS[highlight.iconKey],
        label: t(highlight.labelKey),
    }));

    return (
        <div className="carmen-page vh-page-section">
            <Container className="px-3 px-sm-4">
                <PageHero
                    eyebrow={t(CARMEN_PROFILE.eyebrowKey)}
                    title={t(CARMEN_PROFILE.nameKey)}
                    subtitle={
                        <>
                            <span className="carmen-page__hero-role">{t(CARMEN_PROFILE.roleKey)}</span>
                            <span className="carmen-page__hero-summary">{t(CARMEN_PROFILE.heroSummaryKey)}</span>
                        </>
                    }
                    image={carmenHeroSanctuary}
                    imageAlt={t(CARMEN_PROFILE.imageAltKey)}
                    imageBadge={t(CARMEN_PROFILE.imageBadgeKey)}
                    highlights={heroHighlights}
                >
                    <div className="carmen-page__hero-actions">
                        <PrimaryButton
                            label={t("pages.about_carmen.hero.primary_cta")}
                            variant="secondary"
                            to="/subscripcion/como-funciona"
                            trackId="carmen-hero-cta-subscription"
                        />
                        <a href="#terapias" className="carmen-page__hero-anchor">
                            {t("pages.about_carmen.hero.secondary_cta")}
                        </a>
                    </div>
                </PageHero>

                <BotanicalDivider />

                <CarmenStorySection />

                <CarmenVideoSection />

                <BotanicalDivider variant="subtle" />

                <CarmenTherapiesSection id="terapias" />

                <CarmenCtaBand />
            </Container>
        </div>
    );
}
