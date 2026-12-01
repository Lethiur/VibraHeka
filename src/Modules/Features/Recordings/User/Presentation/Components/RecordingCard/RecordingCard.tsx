import React from "react";
import { RecordingEntity } from "@/Modules/Features/Recordings/User/Domain/Entities/RecordingEntity";
import { RecordingTier } from "@/Modules/Features/Recordings/User/Domain/Enums/RecordingTier";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import "./RecordingCard.scss";
import { Lock, Play, Sparkles, Star } from "lucide-react";
import { useTranslation } from "react-i18next";

interface RecordingCardProps {
    recording: RecordingEntity;
    isAuthenticated: boolean;
    hasActiveSubscription: boolean;
    onPlay: (recording: RecordingEntity) => void;
    onSubscribe: () => void;
    isLoadingUrl?: boolean;
    isSubscribeLoading?: boolean;
}

const RecordingCard: React.FC<RecordingCardProps> = ({
    recording,
    isAuthenticated,
    hasActiveSubscription,
    onPlay,
    onSubscribe,
    isLoadingUrl = false,
    isSubscribeLoading = false,
}) => {
    const { t } = useTranslation();
    const isPremium =
        recording.Tier === RecordingTier.PREMIUM ||
        recording.Tier === RecordingTier.DISCOUNT_FOR_MEMBERS;
    const needsSubscription = isAuthenticated && isPremium && !hasActiveSubscription;

    const getButtonConfig = () => {
        if (!isAuthenticated) {
            return {
                label: t("pages.recordings.card.restricted"),
                disabled: true,
                icon: <Lock size={16} />,
                onClick: () => {},
            };
        }
        if (needsSubscription) {
            return {
                label: isSubscribeLoading
                    ? t("pages.recordings.card.subscribe_loading")
                    : t("pages.recordings.card.subscribe"),
                disabled: isSubscribeLoading,
                icon: <Star size={16} />,
                onClick: onSubscribe,
            };
        }
        return {
            label: t("pages.recordings.card.watch"),
            disabled: isLoadingUrl,
            icon: <Play size={16} />,
            onClick: () => onPlay(recording),
        };
    };

    const btnConfig = getButtonConfig();

    return (
        <article className="recording-card vh-surface-card">
            <div
                className={`recording-card__banner ${
                    isPremium ? "recording-card__banner--premium" : "recording-card__banner--included"
                }`}
            >
                <span
                    className={`recording-card__tier-badge ${
                        isPremium ? "is-premium" : "is-included"
                    }`}
                >
                    {isPremium ? (
                        <>
                            <Star size={12} /> Miembros
                        </>
                    ) : (
                        <>
                            <Sparkles size={12} /> Incluida
                        </>
                    )}
                </span>

                <div className="recording-card__play-emblem" aria-hidden="true">
                    {needsSubscription || !isAuthenticated ? <Lock size={20} /> : <Play size={20} />}
                </div>
            </div>

            <div className="recording-card__body">
                <div className="recording-card__content">
                    <h3 className="recording-card__title">{recording.Name}</h3>
                    <p className="recording-card__description">{recording.Description}</p>
                </div>

                <div className="recording-card__footer">
                    <PrimaryButton
                        variant={needsSubscription ? "secondary" : "primary"}
                        label={btnConfig.label}
                        disabled={btnConfig.disabled}
                        trackId={`recording_action_${recording.Id}`}
                        iconLeft={btnConfig.icon}
                        onClick={btnConfig.onClick}
                        fullWidth
                    />
                </div>
            </div>
        </article>
    );
};

export default RecordingCard;
