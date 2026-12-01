import "./BotanicalDivider.scss";

interface BotanicalDividerProps {
    variant?: "subtle" | "ornament";
    className?: string;
}

/**
 * Divisor orgánico minimalista inspirado en las formas botánicas y fluidas de VibraHeka.
 */
export default function BotanicalDivider({
    variant = "ornament",
    className = "",
}: BotanicalDividerProps) {
    return (
        <div
            className={`vh-botanical-divider vh-botanical-divider--${variant} ${className}`.trim()}
            aria-hidden="true"
        >
            <span className="vh-botanical-divider__line vh-botanical-divider__line--left" />
            {variant === "ornament" && (
                <span className="vh-botanical-divider__emblem">
                    <svg
                        width="28"
                        height="20"
                        viewBox="0 0 28 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M14 18V5M14 9C14 5.5 11 3 7.5 3C7.5 6.5 10.5 9 14 9ZM14 11C14 7.5 17 5 20.5 5C20.5 8.5 17.5 11 14 11Z"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path
                            d="M6 17.5C8.5 16.5 11.2 16.5 14 17.5C16.8 18.5 19.5 18.5 22 17.5"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            strokeLinecap="round"
                            opacity="0.7"
                        />
                    </svg>
                </span>
            )}
            <span className="vh-botanical-divider__line vh-botanical-divider__line--right" />
        </div>
    );
}
