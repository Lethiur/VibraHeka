import { ReactNode } from "react";
import "./SectionHeader.scss";

interface SectionHeaderProps {
    eyebrow?: string;
    title: ReactNode;
    subtitle?: ReactNode;
    align?: "center" | "left";
    tone?: "default" | "light";
    headingLevel?: "h1" | "h2" | "h3";
    className?: string;
}

/**
 * Encabezado editorial reutilizable para secciones de contenido y bienestar.
 */
export default function SectionHeader({
    eyebrow,
    title,
    subtitle,
    align = "center",
    tone = "default",
    headingLevel = "h2",
    className = "",
}: SectionHeaderProps) {
    const HeadingTag = headingLevel;

    return (
        <header
            className={`vh-section-header vh-section-header--${align} vh-section-header--${tone} ${className}`.trim()}
        >
            {eyebrow && <span className="vh-section-header__eyebrow">{eyebrow}</span>}
            <HeadingTag className="vh-section-header__title">{title}</HeadingTag>
            {subtitle && <p className="vh-section-header__subtitle">{subtitle}</p>}
        </header>
    );
}
