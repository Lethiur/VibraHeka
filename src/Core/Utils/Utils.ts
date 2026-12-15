/* ============
   Utils
   ============ */

/**
 * Formats a date string for display in the table.
 * @param date The date string to format.
 * @returns The formatted date string or a dash if the date is invalid or empty.
 */
export function FormatDate(date: string): string {
    if (!date || date.startsWith("0001-01-01")) {
        return "—";
    }

    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime()) || parsed.getUTCFullYear() < 1000) {
        return "—";
    }

    return parsed.toLocaleDateString();
}

/**
 * Formats an ISO date string for `<input type="datetime-local">`, returning `""`
 * when the date is missing, invalid, or represents a sentinel minimum date (`year < 1000`).
 * @param isoDate The ISO date string to format.
 */
export function ToDateTimeLocalValue(isoDate: string | null): string {
    if (!isoDate) return "";
    const parsed = new Date(isoDate);
    if (
        Number.isNaN(parsed.getTime()) ||
        parsed.getUTCFullYear() < 1000 ||
        parsed.getFullYear() < 1000
    ) {
        return "";
    }

    const pad = (value: number): string => String(value).padStart(2, "0");
    return `${parsed.getFullYear()}-${pad(parsed.getMonth() + 1)}-${pad(parsed.getDate())}T${pad(parsed.getHours())}:${pad(parsed.getMinutes())}`;
}

/**
 * Returns a copy of items where only the elements matching `isTarget` are active.
 * @param items The source collection of activatable items.
 * @param isTarget Predicate identifying which item(s) should remain active.
 */
export function SetSingleActiveItem<T extends { IsActive: boolean }>(
    items: readonly T[],
    isTarget: (item: T) => boolean,
): T[] {
    return items.map((item) => ({
        ...item,
        IsActive: isTarget(item),
    }));
}

/**
 * Appends a new item to a collection, deactivating existing items when the new item is active.
 * @param items The existing items.
 * @param newItem The newly created item.
 */
export function AppendWithSingleActive<T extends { IsActive: boolean }>(
    items: readonly T[],
    newItem: T,
): T[] {
    const baseItems = newItem.IsActive
        ? items.map((item) => ({ ...item, IsActive: false }))
        : [...items];

    return [...baseItems, newItem];
}

/**
 * Checks whether more than one item in the collection is currently marked as active.
 * @param items The collection to inspect.
 */
export function HasMultipleActiveItems<T extends { IsActive: boolean }>(
    items: readonly T[],
): boolean {
    let activeCount = 0;
    for (const item of items) {
        if (item.IsActive) {
            activeCount += 1;
            if (activeCount > 1) {
                return true;
            }
        }
    }
    return false;
}

/**
 * Formats a numeric price using `Intl.NumberFormat`, falling back safely when
 * the amount is not finite or the currency code is invalid.
 * @param amount Numeric price amount.
 * @param currency ISO 4217 currency code (e.g., "EUR", "USD", "ARS").
 * @param locale Optional BCP 47 locale tag (defaults to "es-ES").
 */
export function FormatPrice(amount: number, currency: string, locale = "es-ES"): string {
    if (!Number.isFinite(amount) || !currency?.trim()) {
        return `${amount} ${currency}`;
    }

    try {
        return new Intl.NumberFormat(locale, {
            style: "currency",
            currency: currency.trim().toUpperCase(),
        }).format(amount);
    } catch {
        return `${amount} ${currency}`;
    }
}

/**
 * Formats a byte size into a human-readable B / KB / MB string.
 * @param bytes File size in bytes.
 */
export function FormatFileSize(bytes: number): string {
    if (!Number.isFinite(bytes) || bytes < 0) {
        return "0 B";
    }
    if (bytes < 1024) {
        return `${bytes} B`;
    }
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const SUPPORTED_CURRENCY_OPTIONS = [
    { value: "EUR", label: "EUR" },
    { value: "USD", label: "USD" },
    { value: "ARS", label: "ARS" },
] as const;

export const DEFAULT_TIMEZONE_OPTIONS = [
    { value: "UTC", label: "UTC" },
    { value: "America/Buenos_Aires", label: "America/Buenos_Aires (ART)" },
    { value: "America/New_York", label: "America/New_York (ET)" },
    { value: "America/Los_Angeles", label: "America/Los_Angeles (PT)" },
    { value: "Europe/Madrid", label: "Europe/Madrid (CET)" },
    { value: "Europe/London", label: "Europe/London (GMT)" },
    { value: "America/Mexico_City", label: "America/Mexico_City (CST)" },
    { value: "America/Bogota", label: "America/Bogota (COT)" },
    { value: "America/Santiago", label: "America/Santiago (CLT)" },
] as const;

/**
 * Recursively extracts the first string error from a `fluentvalidation-ts`
 * `ValidationErrors` tree.
 * @param error Nested validation error value or map.
 */
export function ExtractFirstValidationError(error: unknown): string | undefined {
    if (typeof error === "string") {
        return error;
    }
    if (Array.isArray(error)) {
        for (const nestedError of error) {
            const message = ExtractFirstValidationError(nestedError);
            if (message) return message;
        }
    } else if (error && typeof error === "object") {
        for (const nestedError of Object.values(error)) {
            const message = ExtractFirstValidationError(nestedError);
            if (message) return message;
        }
    }
    return undefined;
}