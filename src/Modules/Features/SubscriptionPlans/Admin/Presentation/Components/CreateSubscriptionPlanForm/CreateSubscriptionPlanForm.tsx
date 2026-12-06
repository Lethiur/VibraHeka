import { useMemo, useState } from "react";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import SegmentedPillSelector from "@core/Presentation/Components/molecules/SegmentedPillSelector/SegmentedPillSelector";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";
import { FormatPrice } from "@core/Utils/Utils";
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

const CURRENCY_OPTIONS = [
    { value: CurrencyIsoCode.EUR, label: CurrencyIsoCode.EUR },
    { value: CurrencyIsoCode.USD, label: CurrencyIsoCode.USD },
    { value: CurrencyIsoCode.ARS, label: CurrencyIsoCode.ARS },
] as const;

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

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [currencyCode, setCurrencyCode] = useState<CurrencyIsoCode>(CurrencyIsoCode.EUR);
    const [billingInterval, setBillingInterval] = useState<BillingInterval>(BillingInterval.Month);
    const [includesFullCatalog, setIncludesFullCatalog] = useState(true);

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

        await onSubmit({
            Name: name.trim(),
            Description: description.trim(),
            Price: parseFloat(price) || 0,
            CurrencyCode: currencyCode,
            BillingInterval: billingInterval,
            IncludesFullCatalog: includesFullCatalog,
        });
    };

    const parsedPrice = parseFloat(price);
    const hasPricePreview = price.trim() !== "" && Number.isFinite(parsedPrice) && parsedPrice > 0;
    const intervalLabel = billingInterval === BillingInterval.Year
        ? t("pages.admin.subscription_plans.form.intervals.yearly")
        : t("pages.admin.subscription_plans.form.intervals.monthly");

    return (
        <div className="create-subscription-plan-form">
            <ErrorBox message={getDomainErrorMessage(error)} />

            <AdminResourceForm onSubmit={handleSubmit}>
                <AdminResourceForm.Section title={t("pages.admin.subscription_plans.form.sections.details")}>
                    <PrimaryTextInput
                        name="Name"
                        label={t("pages.admin.subscription_plans.form.name_label")}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={isDisabled}
                        required
                        error={getValidationMessage(validationErrors.Name?.toString())}
                    />

                    <PrimaryTextInput
                        name="Description"
                        label={t("pages.admin.subscription_plans.form.description_label")}
                        as="textarea"
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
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
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            disabled={isDisabled}
                            required
                            error={getValidationMessage(validationErrors.Price?.toString())}
                        />

                        <SegmentedPillSelector<CurrencyIsoCode>
                            label={t("pages.admin.subscription_plans.form.currency_label")}
                            options={CURRENCY_OPTIONS}
                            value={currencyCode}
                            onChange={setCurrencyCode}
                            disabled={isDisabled}
                            error={getValidationMessage(validationErrors.CurrencyCode?.toString())}
                        />
                    </div>

                    <SegmentedPillSelector<BillingInterval>
                        label={t("pages.admin.subscription_plans.form.billing_interval_label")}
                        options={intervalOptions}
                        value={billingInterval}
                        onChange={setBillingInterval}
                        disabled={isDisabled}
                        error={getValidationMessage(validationErrors.BillingInterval?.toString())}
                    />

                    <div className="admin-resource-form__toggle-card">
                        <Form.Check
                            type="switch"
                            id="IncludesFullCatalog"
                            name="IncludesFullCatalog"
                            label={t("pages.admin.subscription_plans.form.includes_full_catalog_label")}
                            checked={includesFullCatalog}
                            onChange={(e) => setIncludesFullCatalog(e.target.checked)}
                            disabled={isDisabled}
                        />
                    </div>
                </AdminResourceForm.Section>

                <AdminResourceForm.Footer
                    summary={
                        <>
                            {hasPricePreview && (
                                <span className="admin-resource-form__summary-price">
                                    {t("pages.admin.subscription_plans.form.price_preview")}:{" "}
                                    <strong>{FormatPrice(parsedPrice, currencyCode)}</strong>
                                </span>
                            )}
                            <span className="admin-resource-form__summary-pill">{intervalLabel}</span>
                        </>
                    }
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
