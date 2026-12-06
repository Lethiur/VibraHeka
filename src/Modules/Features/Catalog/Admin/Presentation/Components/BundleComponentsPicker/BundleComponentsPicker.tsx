import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import MultiItemPicker, {
  MultiItemPickerCategory,
  MultiItemPickerSelectedItem,
} from "@core/Presentation/Components/molecules/MultiItemPicker/MultiItemPicker";
import { BundleComponentEntity, BundleComponentProductType } from "@catalog/Domain/Entities/BundleComponentEntity";

export interface BundleCatalogOption {
  ReferenceID: string;
  ProductType: BundleComponentProductType;
  Name: string;
  Category: string;
}

export function buildBundleComponentKey(type: BundleComponentProductType, referenceId: string): string {
  return `${type}:${referenceId}`;
}

export interface BundleComponentsPickerProps {
  options: readonly BundleCatalogOption[];
  components: readonly BundleComponentEntity[];
  onChange: React.Dispatch<React.SetStateAction<BundleComponentEntity[]>>;
  disabled?: boolean;
  error?: string;
}

/**
 * Feature-scoped wrapper around `MultiItemPicker<BundleCatalogOption>` for selecting
 * and adjusting quantities of bundle components.
 */
export default function BundleComponentsPicker({
  options,
  components,
  onChange,
  disabled = false,
  error,
}: BundleComponentsPickerProps) {
  const { t } = useTranslation();

  const pickerCategories = useMemo<MultiItemPickerCategory[]>(() => [
    { id: "recordings", label: t("pages.admin.bundles.categories.recordings"), tone: "primary" },
    { id: "events", label: t("pages.admin.bundles.categories.events"), tone: "secondary" },
    { id: "subscription_plans", label: t("pages.admin.bundles.categories.subscription_plans"), tone: "earth" },
  ], [t]);

  const selectedItems = useMemo<MultiItemPickerSelectedItem[]>(
    () => components.map((component) => ({
      key: buildBundleComponentKey(component.ProductType, component.ReferenceID),
      quantity: component.Quantity,
    })),
    [components],
  );

  const handleAddOption = (option: BundleCatalogOption) => {
    const targetKey = buildBundleComponentKey(option.ProductType, option.ReferenceID);
    onChange((current) => {
      if (current.some((component) => buildBundleComponentKey(component.ProductType, component.ReferenceID) === targetKey)) {
        return current;
      }
      return [
        ...current,
        { ReferenceID: option.ReferenceID, ProductType: option.ProductType, Quantity: 1 },
      ];
    });
  };

  const handleRemoveComponent = (key: string) => {
    onChange((current) =>
      current.filter((component) => buildBundleComponentKey(component.ProductType, component.ReferenceID) !== key),
    );
  };

  const handleQuantityChange = (key: string, quantity: number) => {
    const normalizedQuantity = Number.isInteger(quantity) && quantity >= 1 ? quantity : 1;
    onChange((current) =>
      current.map((component) =>
        buildBundleComponentKey(component.ProductType, component.ReferenceID) === key
          ? { ...component, Quantity: normalizedQuantity }
          : component,
      ),
    );
  };

  return (
    <MultiItemPicker<BundleCatalogOption>
      items={options}
      selectedItems={selectedItems}
      getItemKey={(option) => buildBundleComponentKey(option.ProductType, option.ReferenceID)}
      getItemLabel={(option) => option.Name}
      getItemCategory={(option) => option.Category}
      categories={pickerCategories}
      onAdd={handleAddOption}
      onRemove={handleRemoveComponent}
      onQuantityChange={handleQuantityChange}
      disabled={disabled}
      error={error}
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
  );
}
