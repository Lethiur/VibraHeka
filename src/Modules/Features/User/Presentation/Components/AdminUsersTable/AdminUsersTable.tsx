import { Table } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { parseErrorCode } from "@core/Domain/Errors/ParseErrorCode";
import AppLoader from "@core/Presentation/Components/molecules/AppLoader/AppLoader";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import StatusBadge from "@core/Presentation/Components/atoms/StatusBadge/StatusBadge";
import { FormatDate } from "@core/Utils/Utils";
import {
  ADMIN_ORDER_STATUSES,
  ADMIN_SUBSCRIPTION_STATUSES,
  AdminOrderStatus,
} from "@users/Domain/Entities/AdminUserSubscription";
import { SubscriptionErrors } from "@users/Domain/Errors/SubscriptionErrors";
import { AdminUserRowViewModel } from "../../ViewModels/AdminUserRowViewModel";
import "./AdminUsersTable.scss";

export interface AdminUsersTableProps {
  users: AdminUserRowViewModel[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  invalidCursor: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
  onRestartFromFirstPage: () => void;
  onEditSubscription: (user: AdminUserRowViewModel) => void;
}

const ORDER_STATUS_BADGE_MODIFIER: Record<AdminOrderStatus, string> = {
  [ADMIN_ORDER_STATUSES.Draft]: "",
  [ADMIN_ORDER_STATUSES.PendingPayment]: "admin-users-table__order-badge--pending",
  [ADMIN_ORDER_STATUSES.Paid]: "admin-users-table__order-badge--paid",
  [ADMIN_ORDER_STATUSES.PartiallyRefunded]: "admin-users-table__order-badge--pending",
  [ADMIN_ORDER_STATUSES.Refunded]: "",
  [ADMIN_ORDER_STATUSES.Cancelled]: "admin-users-table__order-badge--danger",
  [ADMIN_ORDER_STATUSES.Failed]: "admin-users-table__order-badge--danger",
};

export default function AdminUsersTable({
  users,
  loading,
  loadingMore,
  error,
  invalidCursor,
  hasMore,
  onLoadMore,
  onRestartFromFirstPage,
  onEditSubscription,
}: AdminUsersTableProps) {
  const { t } = useTranslation();

  const translateSubscriptionError = (errorCode: string): string => {
    const mapped = parseErrorCode(SubscriptionErrors, errorCode, SubscriptionErrors.UNKNOWN_ERROR);
    return t(`errors.subscription.${mapped}`, {
      defaultValue: t(`errors.subscription.${SubscriptionErrors.UNKNOWN_ERROR}`),
    });
  };

  return (
    <section className="vh-surface-card admin-users-table">
      <h2 className="h4">{t("pages.admin.users.list_title")}</h2>
      <p className="admin-users-table__panel-copy">{t("pages.admin.users.list_description")}</p>

      {error && (
        <>
          <ErrorBox message={error} />
          {invalidCursor && (
            <div className="admin-users-table__footer mb-3">
              <PrimaryButton
                variant="primary-outline"
                label={t("pages.admin.users.restart_from_first_page")}
                onClick={onRestartFromFirstPage}
              />
            </div>
          )}
        </>
      )}

      {loading ? (
        <AppLoader message={t("pages.admin.users.loading")} />
      ) : (
        <>
          <Table responsive hover>
            <thead>
              <tr>
                <th>{t("pages.admin.users.columns.id")}</th>
                <th>{t("pages.admin.users.columns.name")}</th>
                <th>{t("pages.admin.users.columns.last_name")}</th>
                <th>{t("pages.admin.users.columns.email")}</th>
                <th>{t("pages.admin.users.columns.start_date")}</th>
                <th>{t("pages.admin.users.columns.end_date")}</th>
                <th>{t("pages.admin.users.columns.subscription_status")}</th>
                <th>{t("pages.admin.users.columns.order_status")}</th>
                <th>{t("pages.admin.users.columns.actions")}</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 && !error ? (
                <tr>
                  <td colSpan={9}>{t("pages.admin.users.empty")}</td>
                </tr>
              ) : users.length > 0 ? (
                users.map((user) => {
                  const subscription = user.subscription;
                  const isSubscriptionActive =
                    subscription?.subscriptionStatus === ADMIN_SUBSCRIPTION_STATUSES.Active ||
                    subscription?.subscriptionStatus === ADMIN_SUBSCRIPTION_STATUSES.Trailing ||
                    subscription?.subscriptionStatus === ADMIN_SUBSCRIPTION_STATUSES.ToBeCancelled;

                  return (
                    <tr key={user.id}>
                      <td className="admin-users-table__id">{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.lastName}</td>
                      <td>{user.email}</td>
                      <td>{subscription ? FormatDate(subscription.startDate) : "—"}</td>
                      <td>{subscription?.endDate ? FormatDate(subscription.endDate) : "—"}</td>
                      <td>
                        {user.subscriptionError ? (
                          <span className="admin-users-table__sub-error" role="alert">
                            {t("pages.admin.users.subscription_load_error", {
                              error: translateSubscriptionError(user.subscriptionError),
                            })}
                          </span>
                        ) : user.subscriptionLoading ? (
                          <span className="admin-users-table__sub-loading">
                            {t("pages.admin.users.subscription_loading")}
                          </span>
                        ) : subscription ? (
                          <StatusBadge
                            active={isSubscriptionActive}
                            activeLabel={t(`pages.admin.users.subscription_status.${subscription.subscriptionStatus}`)}
                            inactiveLabel={t(`pages.admin.users.subscription_status.${subscription.subscriptionStatus}`)}
                          />
                        ) : (
                          <span className="admin-users-table__empty-cell">
                            {t("pages.admin.users.no_subscription")}
                          </span>
                        )}
                      </td>
                      <td>
                        {subscription ? (
                          <span
                            className={`admin-users-table__order-badge ${ORDER_STATUS_BADGE_MODIFIER[subscription.orderStatus] ?? ""}`.trim()}
                          >
                            {t(`pages.admin.users.order_status.${subscription.orderStatus}`)}
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>
                        {subscription && (
                          <div className="admin-users-table__actions">
                            <PrimaryButton
                              variant="primary-outline"
                              label={t("pages.admin.users.edit_subscription")}
                              onClick={() => onEditSubscription(user)}
                            />
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : null}
            </tbody>
          </Table>
          {hasMore && !invalidCursor && (
            <div className="admin-users-table__footer">
              <PrimaryButton
                variant="primary-outline"
                disabled={loadingMore}
                label={loadingMore
                  ? t("pages.admin.users.loading_more")
                  : t("pages.admin.users.load_more")}
                onClick={onLoadMore}
              />
            </div>
          )}
        </>
      )}
    </section>
  );
}
