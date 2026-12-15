import { ReactNode } from "react";
import { CheckCircle2, Clock, Compass, Sparkles, Waves } from "lucide-react";
import { useTranslation } from "react-i18next";
import { CarmenTherapy, CarmenTherapyIconKey } from "@/Modules/Features/AboutCarmen/Data/CarmenContent";
import "./TherapyShowcaseCard.scss";

interface TherapyShowcaseCardProps {
    therapy: CarmenTherapy;
    className?: string;
}

const THERAPY_ICONS: Record<CarmenTherapyIconKey, ReactNode> = {
    sparkles: <Sparkles size={22} aria-hidden="true" />,
    compass: <Compass size={22} aria-hidden="true" />,
    waves: <Waves size={22} aria-hidden="true" />,
};

/**
 * Tarjeta editorial de presentación para cada terapia impartida por Carmen Martín.
 */
export default function TherapyShowcaseCard({ therapy, className = "" }: TherapyShowcaseCardProps) {
    const { t } = useTranslation();

    return (
        <article className={`vh-surface-card therapy-showcase-card ${className}`.trim()}>
            <div className="therapy-showcase-card__header">
                <span className="therapy-showcase-card__icon" aria-hidden="true">
                    {THERAPY_ICONS[therapy.iconKey]}
                </span>
                <h3 className="therapy-showcase-card__title">{t(therapy.titleKey)}</h3>
            </div>

            <div className="therapy-showcase-card__body">
                {therapy.summaryParagraphKeys.map((paragraphKey) => (
                    <p key={paragraphKey} className="therapy-showcase-card__paragraph">
                        {t(paragraphKey)}
                    </p>
                ))}

                <div className="therapy-showcase-card__benefits">
                    <p className="therapy-showcase-card__benefits-label">
                        {t("pages.about_carmen.therapies.benefits_label")}
                    </p>
                    <ul className="therapy-showcase-card__benefits-list">
                        {therapy.benefitKeys.map((benefitKey) => (
                            <li key={benefitKey} className="therapy-showcase-card__benefit-item">
                                <CheckCircle2 size={16} aria-hidden="true" />
                                <span>{t(benefitKey)}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <footer className="therapy-showcase-card__footer">
                <Clock size={16} aria-hidden="true" />
                <span>
                    {t("pages.about_carmen.therapies.duration_label", {
                        duration: t(therapy.durationKey),
                    })}
                </span>
            </footer>
        </article>
    );
}
