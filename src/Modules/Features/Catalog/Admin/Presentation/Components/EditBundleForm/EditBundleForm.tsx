import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";
import { ExtractFirstValidationError } from "@core/Utils/Utils";
import { BundleComponentEntity } from "@catalog/Domain/Entities/BundleComponentEntity";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { UpdateBundleEntity } from "@catalog/Domain/Entities/UpdateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import BundleComponentsPicker, {
  BundleCatalogOption,
} from "@catalog/Admin/Presentation/Components/BundleComponentsPicker/BundleComponentsPicker";
import "./EditBundleForm.scss";

export interface EditBundleFormProps {
  bundle: BundleEntity;
  options: BundleCatalogOption[];
  onSubmit: (data: UpdateBundleEntity) => Promise<void>;
  onCancel?: () => void;
  loading: boolean;
  error?: CatalogErrors | null;
  validationErrors: ValidationErrors<UpdateBundleEntity>;
}

export default function EditBundleForm({
  bundle,
  options,
  onSubmit,
  onCancel,
  loading,
  error = null,
  validationErrors,
}: EditBundleFormProps) {
  const { t } = useTranslation();
  const [components, setComponents] = useState<BundleComponentEntity[]>(
    () => bundle.Components.map((component) => ({ ...component })),
  );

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
      BundleID: bundle.BundleID,
      Name: ((formData.get("name") as string) ?? "").trim(),
      Description: ((formData.get("description") as string) ?? "").trim(),
      Components: components,
    });
  };

  const totalUnits = components.reduce((sum, component) => sum + component.Quantity, 0);
  const domainErrorMessage = error
    ? t(`errors.catalog.${error}`, { defaultValue: t("errors.catalog.GENERAL_ERROR") })
    : null;

  return (
    <div className="edit-bundle-form">
      <ErrorBox message={domainErrorMessage} />

      <AdminResourceForm onSubmit={handleSubmit}>
        <AdminResourceForm.Section>
          <PrimaryTextInput
            name="name"
            label={t("pages.admin.bundles.form.name")}
            placeholder={t("pages.admin.bundles.form.name_placeholder")}
            defaultValue={bundle.Name}
            error={getFieldError(validationErrors.Name)}
            disabled={loading}
            required
          />

          <PrimaryTextInput
            name="description"
            as="textarea"
            rows={3}
            defaultValue={bundle.Description}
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
          cancelLabel={t("pages.admin.bundles.edit_modal.cancel_button")}
          onCancel={onCancel}
          submitLabel={
            loading
              ? t("pages.admin.bundles.edit_modal.submitting_button")
              : t("pages.admin.bundles.edit_modal.submit_button")
          }
          submitDisabled={loading}
          loading={loading}
        />
      </AdminResourceForm>
    </div>
  );
}
