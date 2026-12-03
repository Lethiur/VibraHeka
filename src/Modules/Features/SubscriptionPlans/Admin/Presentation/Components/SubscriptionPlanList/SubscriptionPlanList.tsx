import { Table } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import AppLoader from "@core/Presentation/Components/molecules/AppLoader/AppLoader";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import "./SubscriptionPlanList.scss";

export interface SubscriptionPlanListProps {
    plans: SubscriptionPlanEntity[];
    loading: boolean;
    error: SubscriptionPlansErrors | null;
    toggleLoading: boolean;
    onEdit: (plan: SubscriptionPlanEntity) => void;
    onToggleStatus: (id: string, activate: boolean) => Promise<void>;
}

export default function SubscriptionPlanList({
    plans,
    loading,
    error,
    toggleLoading,
    onEdit,
    onToggleStatus,
}: SubscriptionPlanListProps) {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const getDomainErrorMessage = (errorCode: SubscriptionPlansErrors | null): string | null => {
        if (!errorCode) return null;
        return t(`errors.subscription_plans.${errorCode}`);
    };

    const formatDate = (dateStr: string): string => {
        try {
            return new Date(dateStr).toLocaleString("es-ES", {
                dateStyle: "short",
                timeStyle: "short",
            });
        } catch {
            return dateStr;
        }
    };

    return (
        <section className="vh-surface-card subscription-plan-list">
            <h2 className="h4">{t("pages.admin.subscription_plans.list.title")}</h2>
            <p className="subscription-plan-list__panel-copy">
                {t("pages.admin.subscription_plans.list.description")}
            </p>

            <ErrorBox message={getDomainErrorMessage(error)} />

            {loading ? (
                <AppLoader message={t("pages.admin.subscription_plans.list.loading")} />
            ) : (
                <Table responsive hover>
                    <thead>
                        <tr>
                            <th>{t("pages.admin.subscription_plans.list.columns.name")}</th>
                            <th>{t("pages.admin.subscription_plans.list.columns.description")}</th>
                            <th>{t("pages.admin.subscription_plans.list.columns.includes_full_catalog")}</th>
                            <th>{t("pages.admin.subscription_plans.list.columns.status")}</th>
                            <th>{t("pages.admin.subscription_plans.list.columns.created")}</th>
                            <th>{t("pages.admin.subscription_plans.list.columns.actions")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {plans.length === 0 ? (
                            <tr>
                                <td colSpan={6}>{t("pages.admin.subscription_plans.list.empty")}</td>
                            </tr>
                        ) : (
                            plans.map((plan) => (
                                <tr key={plan.SubscriptionPlanID}>
                                    <td>{plan.Name}</td>
                                    <td>{plan.Description}</td>
                                    <td>
                                        {plan.IncludesFullCatalog
                                            ? t("pages.admin.subscription_plans.list.yes")
                                            : t("pages.admin.subscription_plans.list.no")}
                                    </td>
                                    <td>
                                        <span
                                            className={`subscription-plan-list__badge ${
                                                plan.IsActive
                                                    ? "subscription-plan-list__badge--active"
                                                    : "subscription-plan-list__badge--inactive"
                                            }`}
                                        >
                                            {plan.IsActive
                                                ? t("pages.admin.subscription_plans.status.active")
                                                : t("pages.admin.subscription_plans.status.inactive")}
                                        </span>
                                    </td>
                                    <td>{formatDate(plan.CreatedAt)}</td>
                                    <td className="subscription-plan-list__actions">
                                        <PrimaryButton
                                            variant="primary-outline"
                                            label={t("pages.admin.subscription_plans.list.edit_button")}
                                            onClick={() => onEdit(plan)}
                                        />
                                        <PrimaryButton
                                            variant="dark-outline"
                                            disabled={toggleLoading}
                                            label={plan.IsActive
                                                ? t("pages.admin.subscription_plans.list.deactivate_button")
                                                : t("pages.admin.subscription_plans.list.activate_button")}
                                            onClick={() => onToggleStatus(plan.SubscriptionPlanID, !plan.IsActive)}
                                        />
                                        <PrimaryButton
                                            variant="primary-outline"
                                            label={t("pages.admin.subscription_plans.list.columns.manage_prices")}
                                            onClick={() => navigate(`/admin/catalog/${plan.SubscriptionPlanID}`)}
                                        />
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </Table>
            )}
        </section>
    );
}
