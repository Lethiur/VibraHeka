import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import SegmentedPillSelector from "@core/Presentation/Components/molecules/SegmentedPillSelector/SegmentedPillSelector";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";
import {
  ExtractFirstValidationError,
  SUPPORTED_CURRENCY_OPTIONS,
} from "@core/Utils/Utils";
import { BundleComponentEntity } from "@catalog/Domain/Entities/BundleComponentEntity";
import { CreateBundleEntity } from "@catalog/Domain/Entities/CreateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import BundleComponentsPicker, {
  BundleCatalogOption,
} from "@catalog/Admin/Presentation/Components/BundleComponentsPicker/BundleComponentsPicker";
import "./CreateBundleForm.scss";

export type { BundleCatalogOption };

interface CreateBundleFormProps {
  options: BundleCatalogOption[];
  onSubmit: (data: CreateBundleEntity) => Promise<void>;
  onCancel?: () => void;
  loading: boolean;
  error?: CatalogErrors | null;
  validationErrors: ValidationErrors<CreateBundleEntity>;
}

export default function CreateBundleForm({
  options,
  onSubmit,
  onCancel,
  loading,
  error = null,
  validationErrors,
}: CreateBundleFormProps) {
  const { t } = useTranslation();
  const [components, setComponents] = useState<BundleComponentEntity[]>([]);

  const getFieldError = (fieldError: unknown): string | undefined => {
    const code = ExtractFirstValidationError(fieldError);
    return code
      ? t(`errors.catalog.bundle_validation.${code}`, { defaultValue: code })
      : undefined;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;

    const formData = new FormData(event.currentTarget);
    await onSubmit({
      Name: ((formData.get("name") as string) ?? "").trim(),
      Description: ((formData.get("description") as string) ?? "").trim(),
      Price: Number(formData.get("price")),
      Currency: (formData.get("currency") as string) || "EUR",
      Components: components,
    });
  };

  const totalUnits = components.reduce((sum, component) => sum + component.Quantity, 0);
  const domainErrorMessage = error
    ? t(`errors.catalog.${error}`, { defaultValue: t("errors.catalog.GENERAL_ERROR") })
    : null;

  return (
    <div className="create-bundle-form">
      <ErrorBox message={domainErrorMessage} />

      <AdminResourceForm onSubmit={handleSubmit}>
        <AdminResourceForm.Section>
          <div className="create-bundle-form__basics">
            <PrimaryTextInput
              name="name"
              label={t("pages.admin.bundles.form.name")}
              placeholder={t("pages.admin.bundles.form.name_placeholder")}
              error={getFieldError(validationErrors.Name)}
              disabled={loading}
              required
            />

            <div className="admin-resource-form__pricing-row">
              <PrimaryTextInput
                name="price"
                label={t("pages.admin.bundles.form.price")}
                placeholder={t("pages.admin.bundles.form.price_placeholder")}
                type="number"
                min="0.01"
                step="0.01"
                error={getFieldError(validationErrors.Price)}
                disabled={loading}
                required
              />

              <SegmentedPillSelector<string>
                name="currency"
                label={t("pages.admin.bundles.form.currency")}
                options={SUPPORTED_CURRENCY_OPTIONS}
                defaultValue="EUR"
                disabled={loading}
                error={getFieldError(validationErrors.Currency)}
              />
            </div>
          </div>

          <PrimaryTextInput
            name="description"
            as="textarea"
            rows={3}
            label={t("pages.admin.bundles.form.description")}
            placeholder={t("pages.admin.bundles.form.description_placeholder")}
            error={getFieldError(validationErrors.Description)}
            disabled={loading}
            required
          />
        </AdminResourceForm.Section>

        <AdminResourceForm.Section title={t("pages.admin.bundles.form.components")}>
          <BundleComponentsPicker
            options={options}
            components={components}
            onChange={setComponents}
            disabled={loading}
            error={getFieldError(validationErrors.Components)}
          />
        </AdminResourceForm.Section>

        <AdminResourceForm.Footer
          summary={
            <span className="admin-resource-form__summary-pill">
              {t("pages.admin.bundles.form.summary_items", {
                components: components.length,
                units: totalUnits,
              })}
            </span>
          }
          cancelLabel={t("pages.admin.bundles.form.cancel")}
          onCancel={onCancel}
          submitLabel={
            loading
              ? t("pages.admin.bundles.form.submitting")
              : t("pages.admin.bundles.form.submit")
          }
          submitDisabled={loading || !options.length}
          loading={loading}
        />
      </AdminResourceForm>
    </div>
  );
}
