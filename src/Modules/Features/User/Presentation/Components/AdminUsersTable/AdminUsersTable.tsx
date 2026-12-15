import { Table } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import AppLoader from "@core/Presentation/Components/molecules/AppLoader/AppLoader";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import StatusBadge from "@core/Presentation/Components/atoms/StatusBadge/StatusBadge";
import { ADMIN_SUBSCRIPTION_STATUSES } from "@users/Domain/Entities/AdminUserSubscription";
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
                <th>{t("pages.admin.users.columns.subscription_status")}</th>
                <th>{t("pages.admin.users.columns.actions")}</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 && !error ? (
                <tr>
                  <td colSpan={6}>{t("pages.admin.users.empty")}</td>
                </tr>
              ) : users.length > 0 ? (
                users.map((user) => {
                  const status = user.subscriptionStatus;
                  const isSubscriptionActive =
                    status === ADMIN_SUBSCRIPTION_STATUSES.Active ||
                    status === ADMIN_SUBSCRIPTION_STATUSES.Trailing ||
                    status === ADMIN_SUBSCRIPTION_STATUSES.ToBeCancelled;

                  return (
                    <tr key={user.id}>
                      <td className="admin-users-table__id">{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.lastName}</td>
                      <td>{user.email}</td>
                      <td>
                        {status !== null ? (
                          <StatusBadge
                            active={isSubscriptionActive}
                            activeLabel={t(`pages.admin.users.subscription_status.${status}`)}
                            inactiveLabel={t(`pages.admin.users.subscription_status.${status}`)}
                          />
                        ) : (
                          <span className="admin-users-table__empty-cell">
                            {t("pages.admin.users.no_subscription")}
                          </span>
                        )}
                      </td>
                      <td>
                        {status !== null && (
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
