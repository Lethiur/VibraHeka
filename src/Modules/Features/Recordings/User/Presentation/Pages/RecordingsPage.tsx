import React, { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import VHModal from "@core/Presentation/Components/molecules/VHModal/VHModal";
import { useAtomValue } from "jotai";
import { isAuthenticatedAtom } from "@core/Presentation/Storage/AuthAtom";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys";
import { UserRoles } from "@auth/Domain/Enums/UserRoles";
import UseGetRecordings from "@recordings/User/Presentation/Hooks/UseGetRecordings";
import UseGetRecordingUrl from "@recordings/User/Presentation/Hooks/UseGetRecordingUrl";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import AppLoader from "@core/Presentation/Components/molecules/AppLoader/AppLoader";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import AccountRequiredDisclaimer from "@core/Presentation/Components/organisms/AccountRequiredDisclaimer/AccountRequiredDisclaimer";
import RecordingsList from "@recordings/User/Presentation/Components/RecordingsList/RecordingsList";
import VideoPlayer from "@core/Presentation/Components/atoms/VideoPlayer/VideoPlayer";
import UseGetSubscription from "@users/Presentation/Hooks/UseGetSubscription.ts";
import UseSubscribe from "@users/Presentation/Hooks/UseSubscribe.ts";
import { SubscriptionStatus } from "@users/Domain/Enums/SubscriptionStatus.ts";
import PageHero from "@core/Presentation/Components/molecules/PageHero/PageHero";
import { Clock, PlayCircle, Sparkles } from "lucide-react";
import heroRecordings from "@/Assets/Images/hero-recordings.jpg";
import { useTranslation } from "react-i18next";

import "./RecordingsPage.scss";

const ACTIVE_SUBSCRIPTION_STATUSES: SubscriptionStatus[] = [
    SubscriptionStatus.ACTIVE,
    SubscriptionStatus.TRIALING,
    SubscriptionStatus.TO_BE_CANCELLED,
];

const RecordingsPage: React.FC = () => {
    const { t } = useTranslation();
    const isAuthenticated = useAtomValue(isAuthenticatedAtom);
    const { recordings, loading: recordingsLoading, error: recordingsError } = UseGetRecordings();
    const { getRecordingUrl, loading: urlLoading } = UseGetRecordingUrl();
    const { subscription } = UseGetSubscription();
    const { checkoutURL, loading: subscribeLoading, subscribe } = UseSubscribe();

    const isAdmin = isAuthenticated && localStorage.getItem(STORAGE_KEYS.ROLE) === UserRoles.Admin;
    const hasActiveSubscription =
        isAdmin ||
        (subscription !== null &&
            ACTIVE_SUBSCRIPTION_STATUSES.includes(subscription.SubscriptionStatus));

    const [selectedRecording, setSelectedRecording] = useState<RecordingEntity | null>(null);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);

    // Redirect to Stripe checkout when URL is ready
    useEffect(() => {
        if (checkoutURL) {
            window.open(checkoutURL, "_self");
        }
    }, [checkoutURL]);

    const handlePlay = async (recording: RecordingEntity) => {
        if (!isAuthenticated) return;
        setSelectedRecording(recording);
        setVideoUrl(null);
        try {
            const url = await getRecordingUrl(recording.Id);
            setVideoUrl(url);
        } catch {
            setSelectedRecording(null);
            setVideoUrl(null);
        }
    };

    const handleCloseModal = () => {
        setSelectedRecording(null);
        setVideoUrl(null);
    };

    if (recordingsLoading) {
        return <AppLoader />;
    }

    return (
        <div className="recordings-page vh-page-section">
            <Container>
                <PageHero
                    eyebrow="Biblioteca consciente"
                    title="Grabaciones bajo demanda"
                    subtitle="Vuelve a tus meditaciones, talleres y masterclasses cuando lo necesites y avanza a tu propio ritmo."
                    image={heroRecordings}
                    imageAlt="Espacio de calma para escuchar y ver sesiones grabadas"
                    imageBadge="Disponible 24/7"
                    highlights={[
                        { icon: <Sparkles />, label: "Meditaciones guiadas" },
                        { icon: <PlayCircle />, label: "Talleres y masterclasses" },
                        { icon: <Clock />, label: "A tu propio ritmo" },
                    ]}
                />

                <main className="recordings-page__content">
                    {recordingsError && (
                        <div className="mb-4">
                            <ErrorBox
                                message={t(`errors.recordings.${recordingsError}`, {
                                    defaultValue: t("errors.recordings.LIST_FAILED"),
                                })}
                            />
                        </div>
                    )}

                    {!isAuthenticated && <AccountRequiredDisclaimer />}

                    {isAuthenticated && (
                        <RecordingsList
                            recordings={recordings}
                            isAuthenticated={isAuthenticated}
                            hasActiveSubscription={hasActiveSubscription}
                            onPlay={handlePlay}
                            onSubscribe={subscribe}
                            isLoadingUrl={urlLoading}
                            isSubscribeLoading={subscribeLoading}
                        />
                    )}
                </main>
            </Container>

            {/* Modal de Video */}
            <VHModal
                show={!!selectedRecording}
                onHide={handleCloseModal}
                size="lg"
                centered
                className="recordings-video-modal"
            >
                <VHModal.Header closeButton>
                    <VHModal.Title>{selectedRecording?.Name}</VHModal.Title>
                </VHModal.Header>
                <VHModal.Body className="p-0 bg-dark">
                    {urlLoading || !videoUrl ? (
                        <div className="d-flex justify-content-center align-items-center p-5 text-white">
                            <AppLoader />
                        </div>
                    ) : (
                        <VideoPlayer src={videoUrl} />
                    )}
                </VHModal.Body>
                <VHModal.Footer>
                    <p className="text-muted w-100 text-start m-0">{selectedRecording?.Description}</p>
                </VHModal.Footer>
            </VHModal>
        </div>
    );
};

export default RecordingsPage;
