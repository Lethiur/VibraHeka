import { useMemo, useState } from "react";
import { Check, Minus, Plus, Search, X } from "lucide-react";
import "./MultiItemPicker.scss";

export type MultiItemPickerTone = "primary" | "secondary" | "earth" | "neutral";

export interface MultiItemPickerCategory {
  id: string;
  label: string;
  tone?: MultiItemPickerTone;
}

export interface MultiItemPickerSelectedItem {
  key: string;
  quantity: number;
}

export interface MultiItemPickerLabels {
  allCategories?: string;
  searchPlaceholder?: string;
  clearSearchAriaLabel?: string;
  addButton?: string;
  addedButton?: string;
  selectedTitle?: (count: number) => string;
  emptySearch?: string;
  emptyCatalog?: string;
  emptySelected?: string;
  decreaseQuantityAriaLabel?: (name: string) => string;
  increaseQuantityAriaLabel?: (name: string) => string;
  quantityAriaLabel?: (name: string) => string;
  removeItemAriaLabel?: (name: string) => string;
}

export interface MultiItemPickerProps<T> {
  items: readonly T[];
  selectedItems: readonly MultiItemPickerSelectedItem[];
  getItemKey: (item: T) => string;
  getItemLabel: (item: T) => string;
  getItemCategory: (item: T) => string;
  categories: readonly MultiItemPickerCategory[];
  onAdd: (item: T) => void;
  onRemove: (key: string) => void;
  onQuantityChange: (key: string, quantity: number) => void;
  disabled?: boolean;
  error?: string;
  labels?: MultiItemPickerLabels;
  className?: string;
}

const DEFAULT_TONES: MultiItemPickerTone[] = ["primary", "secondary", "earth", "neutral"];

/**
 * Reusable catalog multi-item picker with category filter pills, instant search,
 * single-click add/remove, and an inline quantity stepper for selected items.
 */
export default function MultiItemPicker<T>({
  items,
  selectedItems,
  getItemKey,
  getItemLabel,
  getItemCategory,
  categories,
  onAdd,
  onRemove,
  onQuantityChange,
  disabled = false,
  error,
  labels,
  className,
}: MultiItemPickerProps<T>) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [quantityDrafts, setQuantityDrafts] = useState<Record<string, string>>({});

  const categoryMetaMap = useMemo(() => {
    const map = new Map<string, { label: string; tone: MultiItemPickerTone }>();
    categories.forEach((category, index) => {
      map.set(category.id, {
        label: category.label,
        tone: category.tone ?? DEFAULT_TONES[index % DEFAULT_TONES.length],
      });
    });
    return map;
  }, [categories]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of items) {
      const category = getItemCategory(item);
      counts.set(category, (counts.get(category) ?? 0) + 1);
    }
    return counts;
  }, [items, getItemCategory]);

  const itemByKey = useMemo(() => {
    const map = new Map<string, T>();
    for (const item of items) {
      map.set(getItemKey(item), item);
    }
    return map;
  }, [items, getItemKey]);

  const selectedKeySet = useMemo(
    () => new Set(selectedItems.map((entry) => entry.key)),
    [selectedItems],
  );

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
    return items.filter((item) => {
      if (activeCategory !== "all" && getItemCategory(item) !== activeCategory) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      return getItemLabel(item).toLocaleLowerCase().includes(normalizedQuery);
    });
  }, [items, activeCategory, searchQuery, getItemCategory, getItemLabel]);

  const clearDraft = (key: string) => {
    setQuantityDrafts((current) => {
      if (!(key in current)) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const handleStepQuantity = (key: string, nextQuantity: number) => {
    clearDraft(key);
    onQuantityChange(key, Math.max(1, nextQuantity));
  };

  const handleInputChange = (key: string, rawValue: string) => {
    setQuantityDrafts((current) => ({ ...current, [key]: rawValue }));
    if (rawValue === "") return;
    const parsed = Number(rawValue);
    if (Number.isInteger(parsed) && parsed >= 1) {
      onQuantityChange(key, parsed);
    }
  };

  const handleInputBlur = (key: string, currentQuantity: number) => {
    const rawValue = quantityDrafts[key];
    clearDraft(key);
    if (rawValue === undefined) return;
    const parsed = Number(rawValue);
    if (!Number.isInteger(parsed) || parsed < 1) {
      onQuantityChange(key, Math.max(1, currentQuantity));
    }
  };

  const allCategoriesLabel = labels?.allCategories ?? "Todos";
  const searchPlaceholder = labels?.searchPlaceholder ?? "Buscar por nombre...";
  const clearSearchAriaLabel = labels?.clearSearchAriaLabel ?? "Limpiar búsqueda";
  const addButtonLabel = labels?.addButton ?? "Añadir";
  const addedButtonLabel = labels?.addedButton ?? "Añadido";
  const selectedTitle = labels?.selectedTitle
    ? labels.selectedTitle(selectedItems.length)
    : `Incluidos en el bundle (${selectedItems.length})`;
  const emptySearchLabel = labels?.emptySearch ?? "No hay coincidencias para tu búsqueda.";
  const emptyCatalogLabel = labels?.emptyCatalog ?? "No hay elementos disponibles.";
  const emptySelectedLabel = labels?.emptySelected ?? "Aún no has seleccionado ningún elemento.";

  return (
    <div className={`multi-item-picker ${error ? "multi-item-picker--invalid" : ""} ${className ?? ""}`}>
      <div className="multi-item-picker__toolbar">
        <div className="multi-item-picker__categories" role="tablist" aria-label={allCategoriesLabel}>
          <button
            type="button"
            className={`multi-item-picker__filter-pill ${activeCategory === "all" ? "is-active" : ""}`}
            aria-pressed={activeCategory === "all"}
            disabled={disabled}
            onClick={() => setActiveCategory("all")}
          >
            <span>{allCategoriesLabel}</span>
            <span className="multi-item-picker__filter-count">{items.length}</span>
          </button>

          {categories.map((category) => {
            const count = categoryCounts.get(category.id) ?? 0;
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                className={`multi-item-picker__filter-pill ${isActive ? "is-active" : ""}`}
                aria-pressed={isActive}
                disabled={disabled}
                onClick={() => setActiveCategory(category.id)}
              >
                <span>{category.label}</span>
                <span className="multi-item-picker__filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="multi-item-picker__search">
          <Search size={16} className="multi-item-picker__search-icon" aria-hidden="true" />
          <input
            type="search"
            className="multi-item-picker__search-input"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            disabled={disabled}
          />
          {searchQuery && (
            <button
              type="button"
              className="multi-item-picker__search-clear"
              onClick={() => setSearchQuery("")}
              aria-label={clearSearchAriaLabel}
              disabled={disabled}
            >
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="multi-item-picker__catalog" role="region" aria-label={searchPlaceholder}>
        {filteredItems.length === 0 ? (
          <p className="multi-item-picker__empty">
            {searchQuery.trim() ? emptySearchLabel : emptyCatalogLabel}
          </p>
        ) : (
          filteredItems.map((item) => {
            const key = getItemKey(item);
            const label = getItemLabel(item);
            const categoryId = getItemCategory(item);
            const categoryMeta = categoryMetaMap.get(categoryId);
            const isSelected = selectedKeySet.has(key);

            return (
              <div
                key={key}
                className={`multi-item-picker__catalog-row ${isSelected ? "is-selected" : ""}`}
              >
                <div className="multi-item-picker__item-info">
                  <span
                    className={`multi-item-picker__category-pill multi-item-picker__category-pill--${categoryMeta?.tone ?? "neutral"}`}
                  >
                    {categoryMeta?.label ?? categoryId}
                  </span>
                  <span className="multi-item-picker__item-name">{label}</span>
                </div>

                <button
                  type="button"
                  className={`multi-item-picker__action-btn ${isSelected ? "is-added" : ""}`}
                  aria-pressed={isSelected}
                  disabled={disabled}
                  onClick={() => (isSelected ? onRemove(key) : onAdd(item))}
                >
                  {isSelected ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>{addedButtonLabel}</span>
                    </>
                  ) : (
                    <>
                      <Plus size={14} aria-hidden="true" />
                      <span>{addButtonLabel}</span>
                    </>
                  )}
                </button>
              </div>
            );
          })
        )}
      </div>

      <div className="multi-item-picker__selected-panel">
        <div className="multi-item-picker__selected-header">
          <span className="multi-item-picker__selected-title">{selectedTitle}</span>
        </div>

        {selectedItems.length === 0 ? (
          <p className="multi-item-picker__empty multi-item-picker__empty--selected">
            {emptySelectedLabel}
          </p>
        ) : (
          <div className="multi-item-picker__selected-list">
            {selectedItems.map((selected) => {
              const item = itemByKey.get(selected.key);
              const label = item ? getItemLabel(item) : selected.key;
              const categoryId = item ? getItemCategory(item) : "";
              const categoryMeta = categoryId ? categoryMetaMap.get(categoryId) : undefined;
              const inputValue = quantityDrafts[selected.key] ?? String(selected.quantity);

              return (
                <div key={selected.key} className="multi-item-picker__selected-row">
                  <div className="multi-item-picker__item-info">
                    {categoryMeta && (
                      <span
                        className={`multi-item-picker__category-pill multi-item-picker__category-pill--${categoryMeta.tone}`}
                      >
                        {categoryMeta.label}
                      </span>
                    )}
                    <span className="multi-item-picker__item-name">{label}</span>
                  </div>

                  <div className="multi-item-picker__selected-controls">
                    <div className="multi-item-picker__stepper">
                      <button
                        type="button"
                        className="multi-item-picker__stepper-btn"
                        aria-label={
                          labels?.decreaseQuantityAriaLabel
                            ? labels.decreaseQuantityAriaLabel(label)
                            : `Reducir cantidad de ${label}`
                        }
                        disabled={disabled || selected.quantity <= 1}
                        onClick={() => handleStepQuantity(selected.key, selected.quantity - 1)}
                      >
                        <Minus size={14} aria-hidden="true" />
                      </button>
                      <input
                        type="number"
                        min={1}
                        step={1}
                        className="multi-item-picker__stepper-input"
                        aria-label={
                          labels?.quantityAriaLabel
                            ? labels.quantityAriaLabel(label)
                            : `Cantidad de ${label}`
                        }
                        value={inputValue}
                        disabled={disabled}
                        onChange={(event) => handleInputChange(selected.key, event.target.value)}
                        onBlur={() => handleInputBlur(selected.key, selected.quantity)}
                      />
                      <button
                        type="button"
                        className="multi-item-picker__stepper-btn"
                        aria-label={
                          labels?.increaseQuantityAriaLabel
                            ? labels.increaseQuantityAriaLabel(label)
                            : `Aumentar cantidad de ${label}`
                        }
                        disabled={disabled}
                        onClick={() => handleStepQuantity(selected.key, selected.quantity + 1)}
                      >
                        <Plus size={14} aria-hidden="true" />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="multi-item-picker__remove-btn"
                      aria-label={
                        labels?.removeItemAriaLabel
                          ? labels.removeItemAriaLabel(label)
                          : `Quitar ${label}`
                      }
                      disabled={disabled}
                      onClick={() => {
                        clearDraft(selected.key);
                        onRemove(selected.key);
                      }}
                    >
                      <X size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {error && (
        <div className="multi-item-picker__error" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
