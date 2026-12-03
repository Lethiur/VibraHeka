import { ReactNode } from "react";
import SectionHeader from "@core/Presentation/Components/atoms/SectionHeader/SectionHeader";
import "./PageHero.scss";

export interface PageHeroHighlight {
    icon?: ReactNode;
    label: string;
}

interface PageHeroProps {
    eyebrow?: string;
    title: ReactNode;
    subtitle?: ReactNode;
    align?: "center" | "left";
    image?: string;
    imageAlt?: string;
    imageBadge?: string;
    highlights?: PageHeroHighlight[];
    children?: ReactNode;
    className?: string;
}

/**
 * Encabezado editorial moderno para páginas internas de la plataforma.
 * Soporta layout split con fotografía editorial o cabecera atmosférica sin imagen.
 */
export default function PageHero({
    eyebrow,
    title,
    subtitle,
    align = "center",
    image,
    imageAlt = "",
    imageBadge,
    highlights,
    children,
    className = "",
}: PageHeroProps) {
    if (image) {
        return (
            <section className={`vh-page-hero vh-page-hero--with-media ${className}`.trim()}>
                <div className="vh-page-hero__body">
                    {eyebrow && <span className="vh-page-hero__eyebrow">{eyebrow}</span>}
                    <h1 className="vh-page-hero__title">{title}</h1>
                    {subtitle && <p className="vh-page-hero__subtitle">{subtitle}</p>}

                    {highlights && highlights.length > 0 && (
                        <div className="vh-page-hero__highlights">
                            {highlights.map((item) => (
                                <span className="vh-page-hero__highlight" key={item.label}>
                                    {item.icon}
                                    <span>{item.label}</span>
                                </span>
                            ))}
                        </div>
                    )}

                    {children && <div className="vh-page-hero__extra">{children}</div>}
                </div>

                <div className="vh-page-hero__media">
                    <img
                        src={image}
                        alt={imageAlt}
                        className="vh-page-hero__image"
                        loading="eager"
                        fetchPriority="high"
                        decoding="async"
                    />
                    {imageBadge && (
                        <span className="vh-page-hero__media-badge">
                            <span className="vh-page-hero__media-dot" aria-hidden="true" />
                            <span>{imageBadge}</span>
                        </span>
                    )}
                </div>
            </section>
        );
    }

    return (
        <section className={`vh-page-hero vh-page-hero--compact vh-page-hero--${align} ${className}`.trim()}>
            <SectionHeader
                eyebrow={eyebrow}
                title={title}
                subtitle={subtitle}
                align={align}
                headingLevel="h1"
                className="vh-page-hero__header"
            />
            {highlights && highlights.length > 0 && (
                <div className="vh-page-hero__highlights vh-page-hero__highlights--center">
                    {highlights.map((item) => (
                        <span className="vh-page-hero__highlight" key={item.label}>
                            {item.icon}
                            <span>{item.label}</span>
                        </span>
                    ))}
                </div>
            )}
            {children && <div className="vh-page-hero__extra">{children}</div>}
        </section>
    );
}
