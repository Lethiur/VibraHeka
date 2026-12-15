import { Col, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import Reveal from "@core/Presentation/Components/molecules/Reveal/Reveal";
import SectionHeader from "@core/Presentation/Components/atoms/SectionHeader/SectionHeader";
import TherapyShowcaseCard from "@/Modules/Features/AboutCarmen/Presentation/Components/Molecules/TherapyShowcaseCard/TherapyShowcaseCard";
import { CARMEN_THERAPIES } from "@/Modules/Features/AboutCarmen/Data/CarmenContent";
import carmenTherapySession from "@/Assets/Images/carmen-therapy-session.jpg";

interface CarmenTherapiesSectionProps {
    id?: string;
}

/**
 * Sección de terapias impartidas por Carmen Martín con introducción visual y grid de tarjetas.
 */
export default function CarmenTherapiesSection({ id = "terapias" }: CarmenTherapiesSectionProps) {
    const { t } = useTranslation();

    return (
        <section id={id} className="carmen-therapies-section" aria-labelledby="carmen-therapies-heading">
            <Reveal>
                <SectionHeader
                    eyebrow={t("pages.about_carmen.therapies.eyebrow")}
                    title={<span id="carmen-therapies-heading">{t("pages.about_carmen.therapies.title")}</span>}
                    subtitle={t("pages.about_carmen.therapies.subtitle")}
                    align="center"
                />

                <div className="carmen-therapies-section__banner vh-surface-card">
                    <div className="carmen-therapies-section__banner-media">
                        <img
                            src={carmenTherapySession}
                            alt={t("pages.about_carmen.therapies.banner_image_alt")}
                            className="carmen-therapies-section__banner-image"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                    <div className="carmen-therapies-section__banner-copy">
                        <span className="carmen-therapies-section__banner-kicker">
                            {t("pages.about_carmen.therapies.banner_kicker")}
                        </span>
                        <h3>{t("pages.about_carmen.therapies.banner_title")}</h3>
                        <p>{t("pages.about_carmen.therapies.banner_text")}</p>
                    </div>
                </div>

                <Row className="g-4">
                    {CARMEN_THERAPIES.map((therapy) => (
                        <Col lg={4} md={6} key={therapy.id}>
                            <TherapyShowcaseCard therapy={therapy} />
                        </Col>
                    ))}
                </Row>
            </Reveal>
        </section>
    );
}
