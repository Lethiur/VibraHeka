import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import MultiItemPicker, {
  MultiItemPickerCategory,
  MultiItemPickerSelectedItem,
} from "@core/Presentation/Components/molecules/MultiItemPicker/MultiItemPicker";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";
import { BundleComponentEntity, BundleComponentProductType } from "@catalog/Domain/Entities/BundleComponentEntity";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { UpdateBundleEntity } from "@catalog/Domain/Entities/UpdateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { BundleCatalogOption } from "@catalog/Admin/Presentation/Components/CreateBundleForm/CreateBundleForm";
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

function optionKey(type: BundleComponentProductType, referenceId: string): string {
  return `${type}:${referenceId}`;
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
  const [name, setName] = useState(bundle.Name);
  const [components, setComponents] = useState<BundleComponentEntity[]>(
    () => bundle.Components.map((component) => ({ ...component })),
  );

  const getFieldError = (fieldError: unknown): string | undefined => {
    if (typeof fieldError === "string") {
      return t(`errors.catalog.bundle_validation.${fieldError}`, { defaultValue: fieldError });
    }
    if (Array.isArray(fieldError)) {
      for (const nestedError of fieldError) {
        const message = getFieldError(nestedError);
        if (message) return message;
      }
    } else if (fieldError && typeof fieldError === "object") {
      for (const nestedError of Object.values(fieldError)) {
        const message = getFieldError(nestedError);
        if (message) return message;
      }
    }
    return undefined;
  };

  const pickerCategories = useMemo<MultiItemPickerCategory[]>(() => [
    { id: "recordings", label: t("pages.admin.bundles.categories.recordings"), tone: "primary" },
    { id: "events", label: t("pages.admin.bundles.categories.events"), tone: "secondary" },
    { id: "subscription_plans", label: t("pages.admin.bundles.categories.subscription_plans"), tone: "earth" },
  ], [t]);

  const selectedItems = useMemo<MultiItemPickerSelectedItem[]>(
    () => components.map((component) => ({
      key: optionKey(component.ProductType, component.ReferenceID),
      quantity: component.Quantity,
    })),
    [components],
  );

  const handleAddOption = (option: BundleCatalogOption) => {
    const targetKey = optionKey(option.ProductType, option.ReferenceID);
    setComponents((current) => {
      if (current.some((component) => optionKey(component.ProductType, component.ReferenceID) === targetKey)) {
        return current;
      }
      return [
        ...current,
        { ReferenceID: option.ReferenceID, ProductType: option.ProductType, Quantity: 1 },
      ];
    });
  };

  const handleRemoveComponent = (key: string) => {
    setComponents((current) =>
      current.filter((component) => optionKey(component.ProductType, component.ReferenceID) !== key),
    );
  };

  const handleQuantityChange = (key: string, quantity: number) => {
    const normalizedQuantity = Number.isInteger(quantity) && quantity >= 1 ? quantity : 1;
    setComponents((current) =>
      current.map((component) =>
        optionKey(component.ProductType, component.ReferenceID) === key
          ? { ...component, Quantity: normalizedQuantity }
          : component,
      ),
    );
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;
    await onSubmit({
      BundleID: bundle.BundleID,
      Name: name.trim(),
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
            name="edit-bundle-name"
            label={t("pages.admin.bundles.form.name")}
            placeholder={t("pages.admin.bundles.form.name_placeholder")}
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={getFieldError(validationErrors.Name)}
            disabled={loading}
            required
          />
        </AdminResourceForm.Section>

        <AdminResourceForm.Section title={t("pages.admin.bundles.form.components")}>
          <MultiItemPicker<BundleCatalogOption>
            items={options}
            selectedItems={selectedItems}
            getItemKey={(option) => optionKey(option.ProductType, option.ReferenceID)}
            getItemLabel={(option) => option.Name}
            getItemCategory={(option) => option.Category}
            categories={pickerCategories}
            onAdd={handleAddOption}
            onRemove={handleRemoveComponent}
            onQuantityChange={handleQuantityChange}
            disabled={loading}
            error={getFieldError(validationErrors.Components)}
            labels={{
              allCategories: t("pages.admin.bundles.form.all_categories"),
              searchPlaceholder: t("pages.admin.bundles.form.search_placeholder"),
              clearSearchAriaLabel: t("pages.admin.bundles.form.clear_search"),
              addButton: t("pages.admin.bundles.form.add_button"),
              addedButton: t("pages.admin.bundles.form.added_button"),
              selectedTitle: (count) => t("pages.admin.bundles.form.selected_title", { count }),
              emptySearch: t("pages.admin.bundles.form.empty_search"),
              emptyCatalog: t("pages.admin.bundles.form.empty_catalog"),
              emptySelected: t("pages.admin.bundles.form.empty_selected"),
              decreaseQuantityAriaLabel: (itemName) =>
                t("pages.admin.bundles.form.decrease_quantity", { name: itemName }),
              increaseQuantityAriaLabel: (itemName) =>
                t("pages.admin.bundles.form.increase_quantity", { name: itemName }),
              quantityAriaLabel: (itemName) =>
                `${t("pages.admin.bundles.form.quantity")} · ${itemName}`,
              removeItemAriaLabel: (itemName) =>
                `${t("pages.admin.bundles.form.remove_component")} · ${itemName}`,
            }}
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
