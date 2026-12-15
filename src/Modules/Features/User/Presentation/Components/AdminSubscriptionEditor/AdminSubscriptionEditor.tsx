import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import AppLoader from "@core/Presentation/Components/molecules/AppLoader/AppLoader";
import VHModal from "@core/Presentation/Components/molecules/VHModal/VHModal";
import { FormatDate, ToDateTimeLocalValue } from "@core/Utils/Utils";
import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";
import {
  ADMIN_ORDER_STATUSES,
  ADMIN_SUBSCRIPTION_STATUSES,
  AdminOrderStatus,
  AdminSubscriptionStatus,
  AdminUserSubscription,
} from "@users/Domain/Entities/AdminUserSubscription";
import { AdminUserRowViewModel } from "@users/Presentation/ViewModels/AdminUserRowViewModel";
import "./AdminSubscriptionEditor.scss";

const subscriptionStatusOptions: AdminSubscriptionStatus[] = [
  ADMIN_SUBSCRIPTION_STATUSES.Created,
  ADMIN_SUBSCRIPTION_STATUSES.Active,
  ADMIN_SUBSCRIPTION_STATUSES.ToBeCancelled,
  ADMIN_SUBSCRIPTION_STATUSES.Cancelled,
  ADMIN_SUBSCRIPTION_STATUSES.Inactive,
  ADMIN_SUBSCRIPTION_STATUSES.Trailing,
];

const orderStatusOptions: AdminOrderStatus[] = [
  ADMIN_ORDER_STATUSES.Draft,
  ADMIN_ORDER_STATUSES.PendingPayment,
  ADMIN_ORDER_STATUSES.Paid,
  ADMIN_ORDER_STATUSES.PartiallyRefunded,
  ADMIN_ORDER_STATUSES.Refunded,
  ADMIN_ORDER_STATUSES.Cancelled,
  ADMIN_ORDER_STATUSES.Failed,
];

export interface AdminSubscriptionEditorProps {
  user: AdminUserRowViewModel | null;
  subscription: AdminUserSubscription | null;
  loadingSubscription: boolean;
  loadError: string | null;
  loading: boolean;
  error?: string | null;
  onSubmit: (data: AdminUpdateUserSubscriptionEntity) => Promise<void>;
  onCancel: () => void;
}

export default function AdminSubscriptionEditor({
  user,
  subscription,
  loadingSubscription,
  loadError,
  loading,
  error = null,
  onSubmit,
  onCancel,
}: AdminSubscriptionEditorProps) {
  const { t } = useTranslation();
  const initialEndDate = ToDateTimeLocalValue(subscription?.EndDate ?? null);
  const [endDate, setEndDate] = useState(initialEndDate);
  const [subscriptionStatus, setSubscriptionStatus] = useState<AdminSubscriptionStatus>(
    subscription?.SubscriptionStatus ?? ADMIN_SUBSCRIPTION_STATUSES.Created,
  );
  const [orderStatus, setOrderStatus] = useState<AdminOrderStatus>(
    subscription?.OrderStatus ?? ADMIN_ORDER_STATUSES.Draft,
  );

  useEffect(() => {
    setEndDate(ToDateTimeLocalValue(subscription?.EndDate ?? null));
    setSubscriptionStatus(subscription?.SubscriptionStatus ?? ADMIN_SUBSCRIPTION_STATUSES.Created);
    setOrderStatus(subscription?.OrderStatus ?? ADMIN_ORDER_STATUSES.Draft);
  }, [user?.id, subscription]);

  if (!user) return null;

  const hasValidEndDateChange =
    endDate !== "" &&
    endDate !== initialEndDate &&
    !Number.isNaN(Date.parse(endDate));
  const hasSubscriptionStatusChange =
    subscription !== null && subscriptionStatus !== subscription.SubscriptionStatus;
  const hasOrderStatusChange =
    subscription !== null && orderStatus !== subscription.OrderStatus;
  const hasChanges = hasValidEndDateChange || hasSubscriptionStatusChange || hasOrderStatusChange;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (!subscription || loading || !hasChanges) return;

    const update: AdminUpdateUserSubscriptionEntity = { UserID: user.id };
    if (hasValidEndDateChange && !Number.isNaN(Date.parse(endDate))) {
      update.EndDate = new Date(endDate).toISOString();
    }
    if (hasSubscriptionStatusChange) {
      update.SubscriptionStatus = subscriptionStatus;
    }
    if (hasOrderStatusChange) {
      update.OrderStatus = orderStatus;
    }
    await onSubmit(update);
  };

  return (
    <VHModal
      show
      centered
      className="admin-subscription-editor__modal"
      onHide={() => {
        if (!loading) onCancel();
      }}
      backdrop={loading ? "static" : true}
      keyboard={!loading}
    >
      <VHModal.Header closeButton={!loading}>
        <VHModal.Title>
          {t("pages.admin.users.edit_modal.title", { name: user.name })}
        </VHModal.Title>
      </VHModal.Header>
      <VHModal.Body>
        <section className="admin-subscription-editor">
          {loadingSubscription ? (
            <AppLoader message={t("pages.admin.users.edit_modal.loading_details")} />
          ) : loadError ? (
            <ErrorBox message={loadError} />
          ) : !subscription ? (
            <p className="admin-subscription-editor__notice">
              {t("pages.admin.users.no_subscription")}
            </p>
          ) : (
            <>
              <div className="admin-subscription-editor__summary">
                <h3 className="admin-subscription-editor__summary-title">
                  {t("pages.admin.users.edit_modal.summary_title")}
                </h3>
                <dl className="admin-subscription-editor__summary-grid">
                  <div className="admin-subscription-editor__summary-item">
                    <dt>{t("pages.admin.users.columns.email")}</dt>
                    <dd>{user.email}</dd>
                  </div>
                  <div className="admin-subscription-editor__summary-item">
                    <dt>{t("pages.admin.users.edit_modal.start_date")}</dt>
                    <dd>{FormatDate(subscription.StartDate)}</dd>
                  </div>
                  <div className="admin-subscription-editor__summary-item">
                    <dt>{t("pages.admin.users.edit_modal.current_end_date")}</dt>
                    <dd>{subscription.EndDate ? FormatDate(subscription.EndDate) : "—"}</dd>
                  </div>
                  <div className="admin-subscription-editor__summary-item">
                    <dt>{t("pages.admin.users.edit_modal.subscription_status")}</dt>
                    <dd>{t(`pages.admin.users.subscription_status.${subscription.SubscriptionStatus}`)}</dd>
                  </div>
                  <div className="admin-subscription-editor__summary-item">
                    <dt>{t("pages.admin.users.edit_modal.order_status")}</dt>
                    <dd>{t(`pages.admin.users.order_status.${subscription.OrderStatus}`)}</dd>
                  </div>
                </dl>
              </div>

              <ErrorBox message={error} />
              <p className="admin-subscription-editor__notice">
                {t("pages.admin.users.edit_modal.stripe_notice")}
              </p>

              <Form onSubmit={handleSubmit} className="admin-subscription-editor__form">
                <Form.Group controlId="AdminSubscriptionEndDate" className="admin-subscription-editor__field">
                  <Form.Label className="admin-subscription-editor__label">
                    {t("pages.admin.users.edit_modal.end_date")}
                  </Form.Label>
                  <Form.Control
                    type="datetime-local"
                    className="admin-subscription-editor__control"
                    value={endDate}
                    onChange={(event) => setEndDate(event.target.value)}
                    disabled={loading}
                  />
                  <Form.Text className="admin-subscription-editor__hint">
                    {t("pages.admin.users.edit_modal.end_date_hint")}
                  </Form.Text>
                </Form.Group>

                <Form.Group controlId="AdminSubscriptionStatus" className="admin-subscription-editor__field">
                  <Form.Label className="admin-subscription-editor__label">
                    {t("pages.admin.users.edit_modal.subscription_status")}
                  </Form.Label>
                  <Form.Select
                    className="admin-subscription-editor__control"
                    value={subscriptionStatus}
                    onChange={(event) => {
                      const option = subscriptionStatusOptions.find((status) => status === event.target.value);
                      if (option) setSubscriptionStatus(option);
                    }}
                    disabled={loading}
                  >
                    {subscriptionStatusOptions.map((status) => (
                      <option key={status} value={status}>
                        {t(`pages.admin.users.subscription_status.${status}`)}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <Form.Group controlId="AdminOrderStatus" className="admin-subscription-editor__field">
                  <Form.Label className="admin-subscription-editor__label">
                    {t("pages.admin.users.edit_modal.order_status")}
                  </Form.Label>
                  <Form.Select
                    className="admin-subscription-editor__control"
                    value={orderStatus}
                    onChange={(event) => {
                      const option = orderStatusOptions.find((status) => status === event.target.value);
                      if (option) setOrderStatus(option);
                    }}
                    disabled={loading}
                  >
                    {orderStatusOptions.map((status) => (
                      <option key={status} value={status}>
                        {t(`pages.admin.users.order_status.${status}`)}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>

                <div className="admin-subscription-editor__actions">
                  <PrimaryButton
                    type="button"
                    variant="dark-outline"
                    disabled={loading}
                    label={t("pages.admin.users.edit_modal.cancel")}
                    onClick={onCancel}
                  />
                  <PrimaryButton
                    type="submit"
                    disabled={loading || !hasChanges}
                    label={loading
                      ? t("pages.admin.users.edit_modal.saving")
                      : t("pages.admin.users.edit_modal.save")}
                  />
                </div>
              </Form>
            </>
          )}
        </section>
      </VHModal.Body>
    </VHModal>
  );
}
