import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Reveal from "@core/Presentation/Components/molecules/Reveal/Reveal";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";

/**
 * Banda final de llamada a la acción para comenzar a practicar con Carmen Martín en VibraHeka.
 */
export default function CarmenCtaBand() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    return (
        <section className="carmen-cta-band" aria-labelledby="carmen-cta-heading">
            <Reveal>
                <div className="carmen-cta-band__card text-center">
                    <span className="carmen-cta-band__eyebrow">{t("pages.about_carmen.cta.eyebrow")}</span>
                    <h2 id="carmen-cta-heading" className="carmen-cta-band__title">
                        {t("pages.about_carmen.cta.title")}
                    </h2>
                    <p className="carmen-cta-band__subtitle mx-auto">
                        {t("pages.about_carmen.cta.subtitle")}
                    </p>

                    <div className="carmen-cta-band__actions">
                        <PrimaryButton
                            label={t("pages.about_carmen.cta.primary_cta")}
                            variant="secondary"
                            trackId="carmen-page-cta-subscription"
                            onClick={() => navigate("/subscripcion/como-funciona")}
                        />
                        <Link to="/actividades" className="carmen-cta-band__secondary-link">
                            {t("pages.about_carmen.cta.secondary_cta")}
                        </Link>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
