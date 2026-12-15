import { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { parseErrorCode } from "@core/Domain/Errors/ParseErrorCode";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import { AdminUpdateUserSubscriptionErrors } from "@users/Application/Errors/AdminUpdateUserSubscriptionErrors";
import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";
import { SubscriptionErrors } from "@users/Domain/Errors/SubscriptionErrors";
import UseGetAdminUsers from "@users/Presentation/Hooks/UseGetAdminUsers";
import UseGetAdminUserSubscription from "@users/Presentation/Hooks/UseGetAdminUserSubscription";
import UseAdminUpdateUserSubscription from "@users/Presentation/Hooks/UseAdminUpdateUserSubscription";
import { AdminUserRowViewModel } from "@users/Presentation/ViewModels/AdminUserRowViewModel";
import AdminUsersTable from "@users/Presentation/Components/AdminUsersTable/AdminUsersTable";
import AdminSubscriptionEditor from "@users/Presentation/Components/AdminSubscriptionEditor/AdminSubscriptionEditor";
import "./AdminUsersPage.scss";

const SEARCH_DEBOUNCE_MS = 300;

export default function AdminUsersPage() {
    const { t } = useTranslation();
    const { ShowNotification } = UseToast();
    const [searchInput, setSearchInput] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    useEffect(() => {
        const trimmedSearch = searchInput.trim();
        if (trimmedSearch === "") {
            setDebouncedSearch("");
            return;
        }

        const timeoutId = window.setTimeout(() => {
            setDebouncedSearch(trimmedSearch);
        }, SEARCH_DEBOUNCE_MS);

        return () => {
            window.clearTimeout(timeoutId);
        };
    }, [searchInput]);

    const {
        users,
        loading,
        loadingMore,
        hasMore,
        error,
        invalidCursor,
        loadMore,
        restartFromFirstPage,
    } = UseGetAdminUsers(debouncedSearch);
    const updateSubscription = UseAdminUpdateUserSubscription();
    const [editingUser, setEditingUser] = useState<AdminUserRowViewModel | null>(null);
    const subscriptionQuery = UseGetAdminUserSubscription(editingUser?.id ?? null);

    const translateListError = (errorCode: string): string => {
        if (errorCode === "US-019") {
            return t("errors.admin_users.US-019", {
                defaultValue: t(`errors.subscription.${SubscriptionErrors.UNKNOWN_ERROR}`),
            });
        }
        const mapped = parseErrorCode(SubscriptionErrors, errorCode, SubscriptionErrors.UNKNOWN_ERROR);
        return t(`errors.subscription.${mapped}`, {
            defaultValue: t(`errors.subscription.${SubscriptionErrors.UNKNOWN_ERROR}`),
        });
    };

    const translateSubscriptionLoadError = (errorCode: string): string => {
        const mapped = parseErrorCode(SubscriptionErrors, errorCode, SubscriptionErrors.UNKNOWN_ERROR);
        return t(`errors.subscription.${mapped}`, {
            defaultValue: t(`errors.subscription.${SubscriptionErrors.UNKNOWN_ERROR}`),
        });
    };

    const translateUpdateError = (errorCode: string): string => {
        const mapped = parseErrorCode(
            AdminUpdateUserSubscriptionErrors,
            errorCode,
            AdminUpdateUserSubscriptionErrors.BACKEND_ERROR,
        );
        return t(`errors.admin_subscription_update.${mapped}`, {
            defaultValue: t(`errors.admin_subscription_update.${AdminUpdateUserSubscriptionErrors.BACKEND_ERROR}`),
        });
    };

    const closeEditor = (): void => {
        if (updateSubscription.loading) return;
        updateSubscription.reset();
        setEditingUser(null);
    };

    const handleSubmit = async (data: AdminUpdateUserSubscriptionEntity): Promise<void> => {
        try {
            await updateSubscription.update(data);
            setEditingUser(null);
            ShowNotification(
                t("pages.admin.users.messages.success_title"),
                t("pages.admin.users.messages.success"),
                NotificationVariant.Success,
            );
        } catch (caught: unknown) {
            const errorCode = typeof caught === "string"
                ? caught
                : AdminUpdateUserSubscriptionErrors.BACKEND_ERROR;
            ShowNotification(
                t("pages.admin.users.messages.error_title"),
                t("pages.admin.users.update_error", { error: translateUpdateError(errorCode) }),
                NotificationVariant.Error,
            );
        }
    };

    return (
        <Container fluid className="py-4 py-md-5 admin-users-page">
            <section className="vh-surface-card mb-4 admin-users-page__header">
                <div className="admin-users-page__header-content">
                    <div>
                        <h1>{t("pages.admin.users.title")}</h1>
                        <p>{t("pages.admin.users.description")}</p>
                    </div>
                </div>
            </section>
            <Row className="g-4">
                <Col lg={12}>
                    <AdminUsersTable
                        users={users}
                        loading={loading}
                        loadingMore={loadingMore}
                        error={error
                            ? invalidCursor
                                ? t("pages.admin.users.invalid_cursor")
                                : t("pages.admin.users.list_error", { error: translateListError(error) })
                            : null}
                        invalidCursor={invalidCursor}
                        hasMore={hasMore}
                        searchValue={searchInput}
                        hasActiveSearch={debouncedSearch.length > 0}
                        onSearchChange={setSearchInput}
                        onClearSearch={() => {
                            setSearchInput("");
                            setDebouncedSearch("");
                        }}
                        onLoadMore={() => { void loadMore(); }}
                        onRestartFromFirstPage={() => { void restartFromFirstPage(); }}
                        onEditSubscription={(user) => {
                            updateSubscription.reset();
                            setEditingUser(user);
                        }}
                    />
                </Col>
            </Row>
            <AdminSubscriptionEditor
                user={editingUser}
                subscription={subscriptionQuery.subscription}
                loadingSubscription={subscriptionQuery.loading}
                loadError={subscriptionQuery.error
                    ? t("pages.admin.users.edit_modal.load_error", {
                        error: translateSubscriptionLoadError(subscriptionQuery.error),
                    })
                    : null}
                loading={updateSubscription.loading}
                error={updateSubscription.error
                    ? t("pages.admin.users.update_error", {
                        error: translateUpdateError(updateSubscription.error),
                    })
                    : null}
                onSubmit={handleSubmit}
                onCancel={closeEditor}
            />
        </Container>
    );
}
