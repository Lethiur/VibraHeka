import { useTranslation } from "react-i18next";
import { CalendarDays, Globe, Info, Users } from "lucide-react";
import { Container } from "react-bootstrap";
import { useAtomValue } from "jotai";
import { isAuthenticatedAtom } from "@core/Presentation/Storage/AuthAtom";
import UseGetSubscription from "@users/Presentation/Hooks/UseGetSubscription";
import { SubscriptionStatus } from "@users/Domain/Enums/SubscriptionStatus";
import Calendar from "../Components/Calendar/Calendar";
import AccountRequiredDisclaimer from "@core/Presentation/Components/organisms/AccountRequiredDisclaimer/AccountRequiredDisclaimer";
import SubscriptionRequiredDisclaimer from "@core/Presentation/Components/organisms/SubscriptionRequiredDisclaimer/SubscriptionRequiredDisclaimer";
import MemberWhatsAppNotice from "../Components/MemberWhatsAppNotice/MemberWhatsAppNotice";
import AppLoader from "@core/Presentation/Components/molecules/AppLoader/AppLoader";
import PageHero from "@core/Presentation/Components/molecules/PageHero/PageHero";
import heroActivities from "@/Assets/Images/hero-activities.jpg";
import "./ActivitiesPage.scss";

export default function ActivitiesPage() {
    const { t } = useTranslation();
    const isAuthenticated = useAtomValue(isAuthenticatedAtom);
    const { subscription, loading } = UseGetSubscription();

    if (loading) {
        return <AppLoader />;
    }

    const hasActiveSubscription = Boolean(
        subscription &&
        (subscription.SubscriptionStatus === SubscriptionStatus.ACTIVE ||
            subscription.SubscriptionStatus === SubscriptionStatus.TRIALING ||
            subscription.SubscriptionStatus === SubscriptionStatus.TO_BE_CANCELLED)
    );

    return (
        <div className="activities-page vh-page-section">
            <Container>
                <PageHero
                    eyebrow="Agenda mensual"
                    title="Encuentros en vivo"
                    subtitle="Reserva tu pausa semanal. Sesiones guiadas en directo para soltar tensión, respirar y reconectar contigo."
                    image={heroActivities}
                    imageAlt="Rincón luminoso preparado para encuentros en vivo"
                    imageBadge="Sesiones en directo"
                    highlights={[
                        { icon: <CalendarDays />, label: "Agenda mensual" },
                        { icon: <Users />, label: "Acompañamiento grupal" },
                        { icon: <Globe />, label: "Horarios internacionales" },
                    ]}
                />

                <main className="activities-page__content">
                    {!isAuthenticated && (
                        <AccountRequiredDisclaimer>
                            <AccountRequiredDisclaimer.Footer>
                                <Info size={16} />
                                <span>{t("pages.activities.account_required_note")}</span>
                            </AccountRequiredDisclaimer.Footer>
                        </AccountRequiredDisclaimer>
                    )}

                    {isAuthenticated && !hasActiveSubscription && <SubscriptionRequiredDisclaimer />}

                    {isAuthenticated && hasActiveSubscription && (
                        <div className="activities-page__member-notice-container mb-12">
                            <MemberWhatsAppNotice />
                        </div>
                    )}

                    <Calendar />
                </main>
            </Container>
        </div>
    );
}
