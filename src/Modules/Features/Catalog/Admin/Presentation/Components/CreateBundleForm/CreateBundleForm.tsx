import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import MultiItemPicker, {
  MultiItemPickerCategory,
  MultiItemPickerSelectedItem,
} from "@core/Presentation/Components/molecules/MultiItemPicker/MultiItemPicker";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import SegmentedPillSelector from "@core/Presentation/Components/molecules/SegmentedPillSelector/SegmentedPillSelector";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";
import { FormatPrice } from "@core/Utils/Utils";
import { BundleComponentEntity, BundleComponentProductType } from "@catalog/Domain/Entities/BundleComponentEntity";
import { CreateBundleEntity } from "@catalog/Domain/Entities/CreateBundleEntity";
import "./CreateBundleForm.scss";

export interface BundleCatalogOption {
  ReferenceID: string;
  ProductType: BundleComponentProductType;
  Name: string;
  Category: string;
}

interface CreateBundleFormProps {
  options: BundleCatalogOption[];
  onSubmit: (data: CreateBundleEntity) => Promise<void>;
  onCancel?: () => void;
  loading: boolean;
  validationErrors: ValidationErrors<CreateBundleEntity>;
}

const CURRENCY_OPTIONS = [
  { value: "EUR", label: "EUR" },
  { value: "USD", label: "USD" },
  { value: "ARS", label: "ARS" },
] as const;

function optionKey(type: BundleComponentProductType, referenceId: string): string {
  return `${type}:${referenceId}`;
}

export default function CreateBundleForm({
  options,
  onSubmit,
  onCancel,
  loading,
  validationErrors,
}: CreateBundleFormProps) {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState<string>("EUR");
  const [components, setComponents] = useState<BundleComponentEntity[]>([]);

  const getFieldError = (error: unknown): string | undefined => {
    if (typeof error === "string") {
      return t(`errors.catalog.bundle_validation.${error}`, { defaultValue: error });
    }
    if (Array.isArray(error)) {
      for (const nestedError of error) {
        const message = getFieldError(nestedError);
        if (message) return message;
      }
    } else if (error && typeof error === "object") {
      for (const nestedError of Object.values(error)) {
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
      Name: name.trim(),
      Price: Number(price),
      Currency: currency,
      Components: components,
    });
  };

  const parsedPrice = Number(price);
  const hasValidPricePreview = price.trim() !== "" && Number.isFinite(parsedPrice) && parsedPrice > 0;
  const totalUnits = components.reduce((sum, component) => sum + component.Quantity, 0);

  return (
    <AdminResourceForm className="create-bundle-form" onSubmit={handleSubmit}>
      <AdminResourceForm.Section>
        <div className="create-bundle-form__basics">
          <PrimaryTextInput
            name="bundle-name"
            label={t("pages.admin.bundles.form.name")}
            placeholder={t("pages.admin.bundles.form.name_placeholder")}
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={getFieldError(validationErrors.Name)}
            disabled={loading}
            required
          />

          <div className="admin-resource-form__pricing-row">
            <PrimaryTextInput
              name="bundle-price"
              label={t("pages.admin.bundles.form.price")}
              placeholder={t("pages.admin.bundles.form.price_placeholder")}
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              error={getFieldError(validationErrors.Price)}
              disabled={loading}
              required
            />

            <SegmentedPillSelector<string>
              label={t("pages.admin.bundles.form.currency")}
              options={CURRENCY_OPTIONS}
              value={currency}
              onChange={setCurrency}
              disabled={loading}
              error={getFieldError(validationErrors.Currency)}
            />
          </div>
        </div>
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
          <>
            <span className="admin-resource-form__summary-pill">
              {t("pages.admin.bundles.form.summary_items", {
                components: components.length,
                units: totalUnits,
              })}
            </span>
            {hasValidPricePreview && (
              <span className="admin-resource-form__summary-price">
                {t("pages.admin.bundles.form.price_preview")}:{" "}
                <strong>{FormatPrice(parsedPrice, currency)}</strong>
              </span>
            )}
          </>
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
  );
}
