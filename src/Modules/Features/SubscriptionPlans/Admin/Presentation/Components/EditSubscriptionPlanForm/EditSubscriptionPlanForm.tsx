import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { UpdateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/UpdateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import "./EditSubscriptionPlanForm.scss";

export interface EditSubscriptionPlanFormProps {
    plan: SubscriptionPlanEntity;
    onSubmit: (plan: UpdateSubscriptionPlanEntity) => Promise<void>;
    onCancel: () => void;
    loading: boolean;
    error: SubscriptionPlansErrors | null;
    validationErrors: ValidationErrors<UpdateSubscriptionPlanEntity>;
}

export default function EditSubscriptionPlanForm({
    plan,
    onSubmit,
    onCancel,
    loading,
    error,
    validationErrors,
}: EditSubscriptionPlanFormProps) {
    const { t } = useTranslation();

    const [name, setName] = useState(plan.Name);
    const [description, setDescription] = useState(plan.Description);
    const [includesFullCatalog, setIncludesFullCatalog] = useState(plan.IncludesFullCatalog);

    useEffect(() => {
        setName(plan.Name);
        setDescription(plan.Description);
        setIncludesFullCatalog(plan.IncludesFullCatalog);
    }, [plan]);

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
        if (loading) return;

        await onSubmit({
            SubscriptionPlanID: plan.SubscriptionPlanID,
            Name: name.trim(),
            Description: description.trim(),
            IncludesFullCatalog: includesFullCatalog,
        });
    };

    return (
        <section className="edit-subscription-plan-form">
            <ErrorBox message={getDomainErrorMessage(error)} />

            <Form onSubmit={handleSubmit} noValidate className="edit-subscription-plan-form__body">
                <PrimaryTextInput
                    name="EditSubscriptionPlanName"
                    label={t("pages.admin.subscription_plans.form.name_label")}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={loading}
                    required
                    error={getValidationMessage(validationErrors.Name?.toString())}
                />

                <PrimaryTextInput
                    name="EditSubscriptionPlanDescription"
                    label={t("pages.admin.subscription_plans.form.description_label")}
                    as="textarea"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={loading}
                    required
                    error={getValidationMessage(validationErrors.Description?.toString())}
                />

                <Form.Group controlId="EditIncludesFullCatalog" className="mb-3">
                    <Form.Check
                        type="checkbox"
                        name="IncludesFullCatalog"
                        label={t("pages.admin.subscription_plans.form.includes_full_catalog_label")}
                        checked={includesFullCatalog}
                        onChange={(e) => setIncludesFullCatalog(e.target.checked)}
                        disabled={loading}
                    />
                </Form.Group>

                <div className="edit-subscription-plan-form__actions">
                    <PrimaryButton
                        type="button"
                        variant="dark-outline"
                        disabled={loading}
                        label={t("pages.admin.subscription_plans.edit_modal.cancel_button")}
                        onClick={onCancel}
                    />
                    <PrimaryButton
                        type="submit"
                        disabled={loading}
                        label={loading
                            ? t("pages.admin.subscription_plans.edit_modal.submitting_button")
                            : t("pages.admin.subscription_plans.edit_modal.submit_button")}
                    />
                </div>
            </Form>
        </section>
    );
}
