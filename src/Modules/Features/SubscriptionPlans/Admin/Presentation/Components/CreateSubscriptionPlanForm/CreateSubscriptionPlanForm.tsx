import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";
import { CurrencyIsoCode } from "@events/Domain/Enums/CurrencyIsoCode";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import "./CreateSubscriptionPlanForm.scss";

export interface CreateSubscriptionPlanFormProps {
    onSubmit: (plan: CreateSubscriptionPlanEntity) => Promise<void>;
    loading: boolean;
    disabled?: boolean;
    error: SubscriptionPlansErrors | null;
    validationErrors: ValidationErrors<CreateSubscriptionPlanEntity>;
}

export default function CreateSubscriptionPlanForm({
    onSubmit,
    loading,
    disabled,
    error,
    validationErrors,
}: CreateSubscriptionPlanFormProps) {
    const { t } = useTranslation();
    const isDisabled = loading || disabled;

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
        const formData = new FormData(e.currentTarget);
        const rawBillingInterval = formData.get("BillingInterval") as string;
        const parsedInterval =
            rawBillingInterval === String(BillingInterval.Year)
                ? BillingInterval.Year
                : BillingInterval.Month;

        const data: CreateSubscriptionPlanEntity = {
            Name: ((formData.get("Name") as string) ?? "").trim(),
            Description: ((formData.get("Description") as string) ?? "").trim(),
            Price: parseFloat(formData.get("Price") as string) || 0,
            CurrencyCode: (formData.get("CurrencyCode") as CurrencyIsoCode) ?? CurrencyIsoCode.EUR,
            BillingInterval: parsedInterval,
            IncludesFullCatalog: formData.get("IncludesFullCatalog") === "on",
        };

        await onSubmit(data);
    };

    return (
        <section className="create-subscription-plan-form">
            <ErrorBox message={getDomainErrorMessage(error)} />

            <Form onSubmit={handleSubmit} noValidate className="create-subscription-plan-form__body">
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

                <Form.Group controlId="Price" className="mb-3">
                    <Form.Label>{t("pages.admin.subscription_plans.form.price_label")}</Form.Label>
                    <Form.Control
                        name="Price"
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        disabled={isDisabled}
                        isInvalid={!!validationErrors.Price}
                    />
                    {validationErrors.Price && (
                        <Form.Control.Feedback type="invalid">
                            {getValidationMessage(validationErrors.Price?.toString())}
                        </Form.Control.Feedback>
                    )}
                </Form.Group>

                <Form.Group controlId="CurrencyCode" className="mb-3">
                    <Form.Label>{t("pages.admin.subscription_plans.form.currency_label")}</Form.Label>
                    <Form.Select
                        name="CurrencyCode"
                        required
                        disabled={isDisabled}
                        isInvalid={!!validationErrors.CurrencyCode}
                        defaultValue={CurrencyIsoCode.EUR}
                    >
                        <option value="">{t("pages.admin.subscription_plans.form.currency_placeholder")}</option>
                        <option value={CurrencyIsoCode.EUR}>Euro (EUR)</option>
                        <option value={CurrencyIsoCode.USD}>Dólar (USD)</option>
                        <option value={CurrencyIsoCode.ARS}>Peso Argentino (ARS)</option>
                    </Form.Select>
                    {validationErrors.CurrencyCode && (
                        <Form.Control.Feedback type="invalid">
                            {getValidationMessage(validationErrors.CurrencyCode?.toString())}
                        </Form.Control.Feedback>
                    )}
                </Form.Group>

                <Form.Group controlId="BillingInterval" className="mb-3">
                    <Form.Label>{t("pages.admin.subscription_plans.form.billing_interval_label")}</Form.Label>
                    <Form.Select
                        name="BillingInterval"
                        required
                        disabled={isDisabled}
                        isInvalid={!!validationErrors.BillingInterval}
                        defaultValue={String(BillingInterval.Month)}
                    >
                        <option value={String(BillingInterval.Month)}>
                            {t("pages.admin.subscription_plans.form.intervals.monthly")}
                        </option>
                        <option value={String(BillingInterval.Year)}>
                            {t("pages.admin.subscription_plans.form.intervals.yearly")}
                        </option>
                    </Form.Select>
                    {validationErrors.BillingInterval && (
                        <Form.Control.Feedback type="invalid">
                            {getValidationMessage(validationErrors.BillingInterval?.toString())}
                        </Form.Control.Feedback>
                    )}
                </Form.Group>

                <Form.Group controlId="IncludesFullCatalog" className="mb-3">
                    <Form.Check
                        type="checkbox"
                        name="IncludesFullCatalog"
                        label={t("pages.admin.subscription_plans.form.includes_full_catalog_label")}
                        disabled={isDisabled}
                        defaultChecked={true}
                    />
                </Form.Group>

                {!isDisabled && (
                    <PrimaryButton
                        type="submit"
                        disabled={isDisabled}
                        fullWidth={true}
                        label={loading
                            ? t("pages.admin.subscription_plans.form.submitting_button")
                            : t("pages.admin.subscription_plans.form.submit_button")}
                    />
                )}
            </Form>
        </section>
    );
}
