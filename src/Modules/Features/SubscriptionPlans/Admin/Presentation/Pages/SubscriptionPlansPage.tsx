import { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import ConfirmationModal from "@core/Presentation/Components/molecules/ConfirmationModal/ConfirmationModal";
import VHModal from "@core/Presentation/Components/molecules/VHModal/VHModal";
import CreateSubscriptionPlanForm from "@subscriptionPlans/Admin/Presentation/Components/CreateSubscriptionPlanForm/CreateSubscriptionPlanForm";
import SubscriptionPlanList from "@subscriptionPlans/Admin/Presentation/Components/SubscriptionPlanList/SubscriptionPlanList";
import UseCreateSubscriptionPlan from "@subscriptionPlans/Admin/Presentation/Hooks/UseCreateSubscriptionPlan";
import UseGetSubscriptionPlans from "@subscriptionPlans/Admin/Presentation/Hooks/UseGetSubscriptionPlans";
import UseToggleSubscriptionPlanStatus from "@subscriptionPlans/Admin/Presentation/Hooks/UseToggleSubscriptionPlanStatus";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import "./SubscriptionPlansPage.scss";

export default function SubscriptionPlansPage() {
    const { t } = useTranslation();
    const { ShowNotification } = UseToast();
    const { CreateSubscriptionPlan, createdId, loading, error, validationErrors } = UseCreateSubscriptionPlan();
    const { plans, loading: listLoading, error: listError, refetch } = UseGetSubscriptionPlans();
    const { ToggleStatus, loading: toggleLoading } = UseToggleSubscriptionPlanStatus();
    const [showFormModal, setShowFormModal] = useState(false);
    const [toggleConfirmation, setToggleConfirmation] = useState<{ id: string; activate: boolean } | null>(null);

    useEffect(() => {
        if (!createdId) return;
        setShowFormModal(false);
        ShowNotification(
            t("pages.admin.subscription_plans.messages.success_title"),
            t("pages.admin.subscription_plans.messages.success_content"),
            NotificationVariant.Success
        );
        refetch();
    }, [createdId, ShowNotification, t]);

    useEffect(() => {
        if (!error) return;
        ShowNotification(
            t("pages.admin.subscription_plans.messages.error_title"),
            t(`errors.subscription_plans.${error}`),
            NotificationVariant.Error
        );
    }, [error, ShowNotification, t]);

    const handleSubmit = async (data: CreateSubscriptionPlanEntity): Promise<void> => {
        await CreateSubscriptionPlan(data);
    };

    const handleToggleStatus = async (id: string, activate: boolean): Promise<void> => {
        setToggleConfirmation({ id, activate });
    };

    const handleCloseToggleConfirmation = (): void => {
        if (!toggleLoading) {
            setToggleConfirmation(null);
        }
    };

    const handleConfirmToggleStatus = async (): Promise<void> => {
        if (!toggleConfirmation) return;

        const { id, activate } = toggleConfirmation;
        setToggleConfirmation(null);
        const result = await ToggleStatus(id, activate);

        if (result.ok) {
            ShowNotification(
                t("pages.admin.subscription_plans.list.toggle_success_title"),
                t("pages.admin.subscription_plans.list.toggle_success_content"),
                NotificationVariant.Success
            );
        } else {
            ShowNotification(
                t("pages.admin.subscription_plans.messages.error_title"),
                t(`errors.subscription_plans.${result.error ?? SubscriptionPlansErrors.TOGGLE_STATUS_FAILED}`),
                NotificationVariant.Error
            );
        }
    };

    return (
        <>
            <ConfirmationModal
                show={toggleConfirmation !== null}
                title={toggleConfirmation?.activate
                    ? t("pages.admin.subscription_plans.activation_modal.activate_title")
                    : t("pages.admin.subscription_plans.activation_modal.deactivate_title")}
                description={toggleConfirmation?.activate
                    ? t("pages.admin.subscription_plans.list.activate_confirm")
                    : t("pages.admin.subscription_plans.list.deactivate_confirm")}
                confirmLabel={toggleConfirmation?.activate
                    ? t("pages.admin.subscription_plans.list.activate_button")
                    : t("pages.admin.subscription_plans.list.deactivate_button")}
                cancelLabel={t("pages.admin.subscription_plans.activation_modal.cancel_button")}
                loading={toggleLoading}
                onCancel={handleCloseToggleConfirmation}
                onConfirm={handleConfirmToggleStatus}
            />
            <VHModal
                show={showFormModal}
                backdrop={loading ? "static" : true}
                keyboard={!loading}
                onHide={() => { if (!loading) setShowFormModal(false); }}
                centered
            >
                <VHModal.Header closeButton={!loading}>
                    <VHModal.Title>{t("pages.admin.subscription_plans.form.title")}</VHModal.Title>
                </VHModal.Header>
                <VHModal.Body>
                    <CreateSubscriptionPlanForm
                        onSubmit={handleSubmit}
                        loading={loading}
                        disabled={loading}
                        error={error}
                        validationErrors={validationErrors}
                    />
                </VHModal.Body>
            </VHModal>

            <Container fluid className="py-4 py-md-5 subscription-plans-page">
                <section className="vh-surface-card mb-4 subscription-plans-page__header">
                    <div className="subscription-plans-page__header-content">
                        <div>
                            <h1>{t("pages.admin.subscription_plans.title")}</h1>
                            <p>{t("pages.admin.subscription_plans.description")}</p>
                        </div>
                        <PrimaryButton
                            label={t("pages.admin.subscription_plans.new_plan_button")}
                            onClick={() => setShowFormModal(true)}
                        />
                    </div>
                </section>

                <Row className="g-4">
                    <Col lg={12}>
                        <SubscriptionPlanList
                            plans={plans}
                            loading={listLoading}
                            error={listError}
                            toggleLoading={toggleLoading}
                            onToggleStatus={handleToggleStatus}
                        />
                    </Col>
                </Row>
            </Container>
        </>
    );
}
