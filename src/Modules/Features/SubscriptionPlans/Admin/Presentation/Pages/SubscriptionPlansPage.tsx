import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Col, Container, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import ConfirmationModal from "@core/Presentation/Components/molecules/ConfirmationModal/ConfirmationModal";
import VHModal from "@core/Presentation/Components/molecules/VHModal/VHModal";
import CreateSubscriptionPlanForm from "@subscriptionPlans/Admin/Presentation/Components/CreateSubscriptionPlanForm/CreateSubscriptionPlanForm";
import EditSubscriptionPlanForm from "@subscriptionPlans/Admin/Presentation/Components/EditSubscriptionPlanForm/EditSubscriptionPlanForm";
import SubscriptionPlanList from "@subscriptionPlans/Admin/Presentation/Components/SubscriptionPlanList/SubscriptionPlanList";
import UseCreateSubscriptionPlan from "@subscriptionPlans/Admin/Presentation/Hooks/UseCreateSubscriptionPlan";
import UseGetSubscriptionPlans, { SUBSCRIPTION_PLANS_QUERY_KEY } from "@subscriptionPlans/Admin/Presentation/Hooks/UseGetSubscriptionPlans";
import UseToggleSubscriptionPlanStatus from "@subscriptionPlans/Admin/Presentation/Hooks/UseToggleSubscriptionPlanStatus";
import UseUpdateSubscriptionPlan from "@subscriptionPlans/Admin/Presentation/Hooks/UseUpdateSubscriptionPlan";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { UpdateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/UpdateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import "./SubscriptionPlansPage.scss";

export default function SubscriptionPlansPage() {
    const { t } = useTranslation();
    const { ShowNotification } = UseToast();
    const queryClient = useQueryClient();
    const {
        CreateSubscriptionPlan,
        createdId,
        loading,
        error,
        validationErrors,
        reset: resetCreateState,
    } = UseCreateSubscriptionPlan();
    const { plans, loading: listLoading, error: listError } = UseGetSubscriptionPlans();
    const { ToggleStatus, loading: toggleLoading } = UseToggleSubscriptionPlanStatus();
    const {
        UpdateSubscriptionPlan,
        Reset: resetUpdateState,
        loading: updateLoading,
        error: updateError,
        validationErrors: updateValidationErrors,
    } = UseUpdateSubscriptionPlan();
    const [showFormModal, setShowFormModal] = useState(false);
    const [editingPlan, setEditingPlan] = useState<SubscriptionPlanEntity | null>(null);
    const [toggleConfirmation, setToggleConfirmation] = useState<{ id: string; activate: boolean } | null>(null);
    const pendingPlanRef = useRef<CreateSubscriptionPlanEntity | null>(null);

    useEffect(() => {
        if (!createdId) return;
        setShowFormModal(false);
        const submitted = pendingPlanRef.current;
        if (submitted) {
            const now = new Date().toISOString();
            const newPlan: SubscriptionPlanEntity = {
                SubscriptionPlanID: createdId,
                Name: submitted.Name,
                Description: submitted.Description,
                IsActive: true,
                IncludesFullCatalog: submitted.IncludesFullCatalog,
                CreatedAt: now,
                LastUpdatedAt: now,
            };
            queryClient.setQueryData<SubscriptionPlanEntity[]>(SUBSCRIPTION_PLANS_QUERY_KEY, (prev) => [
                newPlan,
                ...(prev ?? []).filter((p) => p.SubscriptionPlanID !== createdId),
            ]);
            pendingPlanRef.current = null;
        }
        ShowNotification(
            t("pages.admin.subscription_plans.messages.success_title"),
            t("pages.admin.subscription_plans.messages.success_content"),
            NotificationVariant.Success
        );
    }, [createdId, queryClient, ShowNotification, t]);

    useEffect(() => {
        if (!error) return;
        ShowNotification(
            t("pages.admin.subscription_plans.messages.error_title"),
            t(`errors.subscription_plans.${error}`),
            NotificationVariant.Error
        );
    }, [error, ShowNotification, t]);

    const handleSubmit = async (data: CreateSubscriptionPlanEntity): Promise<void> => {
        pendingPlanRef.current = data;
        await CreateSubscriptionPlan(data);
    };

    const handleOpenEdit = (plan: SubscriptionPlanEntity): void => {
        resetUpdateState();
        setEditingPlan(plan);
    };

    const handleCloseEdit = (): void => {
        if (updateLoading) return;
        resetUpdateState();
        setEditingPlan(null);
    };

    const handleEditSubmit = async (data: UpdateSubscriptionPlanEntity): Promise<void> => {
        const result = await UpdateSubscriptionPlan(data);
        if (result.ok) {
            resetUpdateState();
            setEditingPlan(null);
            ShowNotification(
                t("pages.admin.subscription_plans.edit_modal.success_title"),
                t("pages.admin.subscription_plans.edit_modal.success_content"),
                NotificationVariant.Success
            );
        } else if (result.error) {
            ShowNotification(
                t("pages.admin.subscription_plans.messages.error_title"),
                t(`errors.subscription_plans.${result.error}`),
                NotificationVariant.Error
            );
        }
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
                size="lg"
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
                        key={showFormModal ? "open" : "closed"}
                        onSubmit={handleSubmit}
                        onCancel={() => { if (!loading) setShowFormModal(false); }}
                        loading={loading}
                        disabled={loading}
                        error={error}
                        validationErrors={validationErrors}
                    />
                </VHModal.Body>
            </VHModal>

            <VHModal
                show={editingPlan !== null}
                backdrop={updateLoading ? "static" : true}
                keyboard={!updateLoading}
                onHide={handleCloseEdit}
                centered
            >
                <VHModal.Header closeButton={!updateLoading}>
                    <VHModal.Title>{t("pages.admin.subscription_plans.edit_modal.title")}</VHModal.Title>
                </VHModal.Header>
                <VHModal.Body>
                    {editingPlan && (
                        <EditSubscriptionPlanForm
                            key={editingPlan.SubscriptionPlanID}
                            plan={editingPlan}
                            onSubmit={handleEditSubmit}
                            onCancel={handleCloseEdit}
                            loading={updateLoading}
                            error={updateError}
                            validationErrors={updateValidationErrors}
                        />
                    )}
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
                            onClick={() => {
                                resetCreateState();
                                setShowFormModal(true);
                            }}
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
                            onEdit={handleOpenEdit}
                            onToggleStatus={handleToggleStatus}
                        />
                    </Col>
                </Row>
            </Container>
        </>
    );
}
