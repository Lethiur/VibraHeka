import { useMemo } from "react";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import SegmentedPillSelector from "@core/Presentation/Components/molecules/SegmentedPillSelector/SegmentedPillSelector";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";
import { SUPPORTED_CURRENCY_OPTIONS } from "@core/Utils/Utils";
import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";
import { CurrencyIsoCode } from "@events/Domain/Enums/CurrencyIsoCode";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import "./CreateSubscriptionPlanForm.scss";

export interface CreateSubscriptionPlanFormProps {
    onSubmit: (plan: CreateSubscriptionPlanEntity) => Promise<void>;
    onCancel?: () => void;
    loading: boolean;
    disabled?: boolean;
    error: SubscriptionPlansErrors | null;
    validationErrors: ValidationErrors<CreateSubscriptionPlanEntity>;
}

export default function CreateSubscriptionPlanForm({
    onSubmit,
    onCancel,
    loading,
    disabled,
    error,
    validationErrors,
}: CreateSubscriptionPlanFormProps) {
    const { t } = useTranslation();
    const isDisabled = loading || disabled;

    const intervalOptions = useMemo(() => [
        { value: BillingInterval.Month, label: t("pages.admin.subscription_plans.form.intervals.monthly") },
        { value: BillingInterval.Year, label: t("pages.admin.subscription_plans.form.intervals.yearly") },
    ], [t]);

    const getValidationMessage = (errorCode?: string): string | undefined => {
        if (!errorCode) return undefined;
        return t(`errors.subscription_plans.${errorCode}`);
    };

    const getDomainErrorMessage = (errorCode: SubscriptionPlansErrors | null): string | null => {
        if (!errorCode) return null;
        return t(`errors.subscription_plans.${errorCode}`);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        if (isDisabled) return;

        const formData = new FormData(e.currentTarget);
        const rawBillingInterval = (formData.get("BillingInterval") as string) ?? "";
        const parsedInterval =
            rawBillingInterval === String(BillingInterval.Year)
                ? BillingInterval.Year
                : BillingInterval.Month;

        await onSubmit({
            Name: ((formData.get("Name") as string) ?? "").trim(),
            Description: ((formData.get("Description") as string) ?? "").trim(),
            Price: parseFloat((formData.get("Price") as string) ?? "") || 0,
            CurrencyCode: ((formData.get("CurrencyCode") as CurrencyIsoCode) || CurrencyIsoCode.EUR),
            BillingInterval: parsedInterval,
            IncludesFullCatalog: formData.get("IncludesFullCatalog") === "on",
        });
    };

    return (
        <div className="create-subscription-plan-form">
            <ErrorBox message={getDomainErrorMessage(error)} />

            <AdminResourceForm onSubmit={handleSubmit}>
                <AdminResourceForm.Section title={t("pages.admin.subscription_plans.form.sections.details")}>
                    <PrimaryTextInput
                        name="Name"
                        label={t("pages.admin.subscription_plans.form.name_label")}
                        disabled={isDisabled}
                        required
                        error={getValidationMessage(validationErrors.Name?.toString())}
                    />

                    <PrimaryTextInput
                        name="Description"
                        label={t("pages.admin.subscription_plans.form.description_label")}
                        as="textarea"
                        rows={3}
                        disabled={isDisabled}
                        required
                        error={getValidationMessage(validationErrors.Description?.toString())}
                    />
                </AdminResourceForm.Section>

                <AdminResourceForm.Section title={t("pages.admin.subscription_plans.form.sections.pricing")}>
                    <div className="admin-resource-form__pricing-row">
                        <PrimaryTextInput
                            name="Price"
                            label={t("pages.admin.subscription_plans.form.price_label")}
                            type="number"
                            min="0"
                            step="0.01"
                            disabled={isDisabled}
                            required
                            error={getValidationMessage(validationErrors.Price?.toString())}
                        />

                        <SegmentedPillSelector<string>
                            name="CurrencyCode"
                            label={t("pages.admin.subscription_plans.form.currency_label")}
                            options={SUPPORTED_CURRENCY_OPTIONS}
                            defaultValue={CurrencyIsoCode.EUR}
                            disabled={isDisabled}
                            error={getValidationMessage(validationErrors.CurrencyCode?.toString())}
                        />
                    </div>

                    <SegmentedPillSelector<BillingInterval>
                        name="BillingInterval"
                        label={t("pages.admin.subscription_plans.form.billing_interval_label")}
                        options={intervalOptions}
                        defaultValue={BillingInterval.Month}
                        disabled={isDisabled}
                        error={getValidationMessage(validationErrors.BillingInterval?.toString())}
                    />

                    <div className="admin-resource-form__toggle-card">
                        <Form.Check
                            type="switch"
                            id="IncludesFullCatalog"
                            name="IncludesFullCatalog"
                            label={t("pages.admin.subscription_plans.form.includes_full_catalog_label")}
                            defaultChecked={true}
                            disabled={isDisabled}
                        />
                    </div>
                </AdminResourceForm.Section>

                <AdminResourceForm.Footer
                    cancelLabel={t("pages.admin.subscription_plans.form.cancel_button")}
                    onCancel={onCancel}
                    submitLabel={
                        loading
                            ? t("pages.admin.subscription_plans.form.submitting_button")
                            : t("pages.admin.subscription_plans.form.submit_button")
                    }
                    submitDisabled={isDisabled}
                    loading={isDisabled}
                />
            </AdminResourceForm>
        </div>
    );
}
