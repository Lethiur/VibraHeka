import { useMemo, useState } from "react";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import SegmentedPillSelector from "@core/Presentation/Components/molecules/SegmentedPillSelector/SegmentedPillSelector";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";
import { FormatPrice } from "@core/Utils/Utils";
import { CreateEventEntity } from "@events/Domain/Entities/CreateEventEntity";
import { CurrencyIsoCode } from "@events/Domain/Enums/CurrencyIsoCode";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import "./CreateEventForm.scss";

export interface CreateEventFormProps {
    onSubmit: (event: CreateEventEntity) => Promise<void>;
    onCancel?: () => void;
    loading: boolean;
    disabled?: boolean;
    error: EventsErrors | null;
    validationErrors: ValidationErrors<CreateEventEntity>;
}

const TIMEZONE_OPTIONS = [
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

const CURRENCY_OPTIONS = [
    { value: CurrencyIsoCode.EUR, label: CurrencyIsoCode.EUR },
    { value: CurrencyIsoCode.USD, label: CurrencyIsoCode.USD },
    { value: CurrencyIsoCode.ARS, label: CurrencyIsoCode.ARS },
] as const;

function getDefaultTimezone(): string {
    try {
        const localTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (TIMEZONE_OPTIONS.some((option) => option.value === localTimezone)) {
            return localTimezone;
        }
    } catch {
        // Fallback below
    }
    return "Europe/Madrid";
}

export default function CreateEventForm({
    onSubmit,
    onCancel,
    loading,
    disabled,
    error,
    validationErrors,
}: CreateEventFormProps) {
    const { t } = useTranslation();
    const isDisabled = loading || disabled;

    const [eventName, setEventName] = useState("");
    const [eventDescription, setEventDescription] = useState("");
    const [eventDate, setEventDate] = useState("");
    const [duration, setDuration] = useState("");
    const [eventTimezone, setEventTimezone] = useState<string>(() => getDefaultTimezone());
    const [price, setPrice] = useState("");
    const [currencyCode, setCurrencyCode] = useState<CurrencyIsoCode>(CurrencyIsoCode.EUR);

    const getValidationMessage = (errorCode?: string): string | undefined => {
        if (!errorCode) return undefined;
        return t(`errors.events.${errorCode}`);
    };

    const getDomainErrorMessage = (errorCode: EventsErrors | null): string | null => {
        if (!errorCode) return null;
        return t(`errors.events.${errorCode}`);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        if (isDisabled) return;

        await onSubmit({
            EventName: eventName.trim(),
            EventDescription: eventDescription.trim(),
            EventDate: eventDate,
            Duration: parseInt(duration, 10) || 0,
            EventTimezone: eventTimezone,
            Price: parseFloat(price) || 0,
            CurrencyCode: currencyCode,
        });
    };

    const parsedDuration = useMemo(() => parseInt(duration, 10), [duration]);
    const parsedPrice = useMemo(() => parseFloat(price), [price]);
    const hasDurationSummary = Number.isInteger(parsedDuration) && parsedDuration > 0;
    const hasPricePreview = price.trim() !== "" && Number.isFinite(parsedPrice) && parsedPrice > 0;

    return (
        <div className="create-event-form">
            <ErrorBox message={getDomainErrorMessage(error)} />

            <AdminResourceForm onSubmit={handleSubmit}>
                <AdminResourceForm.Section title={t("pages.admin.events.form.sections.details")}>
                    <PrimaryTextInput
                        name="EventName"
                        label={t("pages.admin.events.form.name_label")}
                        value={eventName}
                        onChange={(e) => setEventName(e.target.value)}
                        disabled={isDisabled}
                        required
                        error={getValidationMessage(validationErrors.EventName?.toString())}
                    />

                    <PrimaryTextInput
                        name="EventDescription"
                        label={t("pages.admin.events.form.description_label")}
                        as="textarea"
                        rows={3}
                        value={eventDescription}
                        onChange={(e) => setEventDescription(e.target.value)}
                        disabled={isDisabled}
                        required
                        error={getValidationMessage(validationErrors.EventDescription?.toString())}
                    />
                </AdminResourceForm.Section>

                <AdminResourceForm.Section title={t("pages.admin.events.form.sections.schedule")}>
                    <div className="admin-resource-form__grid-3">
                        <PrimaryTextInput
                            name="EventDate"
                            label={t("pages.admin.events.form.date_label")}
                            type="datetime-local"
                            value={eventDate}
                            onChange={(e) => setEventDate(e.target.value)}
                            disabled={isDisabled}
                            required
                            error={getValidationMessage(validationErrors.EventDate?.toString())}
                        />

                        <PrimaryTextInput
                            name="Duration"
                            label={t("pages.admin.events.form.duration_label")}
                            type="number"
                            min="1"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            disabled={isDisabled}
                            required
                            error={getValidationMessage(validationErrors.Duration?.toString())}
                        />

                        <Form.Group controlId="EventTimezone" className="admin-resource-form__field">
                            <Form.Label className="admin-resource-form__field-label">
                                {t("pages.admin.events.form.timezone_label")}
                            </Form.Label>
                            <Form.Select
                                name="EventTimezone"
                                className="admin-resource-form__select"
                                value={eventTimezone}
                                onChange={(e) => setEventTimezone(e.target.value)}
                                required
                                disabled={isDisabled}
                                isInvalid={!!validationErrors.EventTimezone}
                            >
                                <option value="">{t("pages.admin.events.form.timezone_placeholder")}</option>
                                {TIMEZONE_OPTIONS.map((timezone) => (
                                    <option key={timezone.value} value={timezone.value}>
                                        {timezone.label}
                                    </option>
                                ))}
                            </Form.Select>
                            {validationErrors.EventTimezone && (
                                <Form.Control.Feedback type="invalid" className="d-block">
                                    {getValidationMessage(validationErrors.EventTimezone?.toString())}
                                </Form.Control.Feedback>
                            )}
                        </Form.Group>
                    </div>
                </AdminResourceForm.Section>

                <AdminResourceForm.Section title={t("pages.admin.events.form.sections.pricing")}>
                    <div className="admin-resource-form__pricing-row">
                        <PrimaryTextInput
                            name="Price"
                            label={t("pages.admin.events.form.price_label")}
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
                            label={t("pages.admin.events.form.currency_label")}
                            options={CURRENCY_OPTIONS}
                            value={currencyCode}
                            onChange={setCurrencyCode}
                            disabled={isDisabled}
                            error={getValidationMessage(validationErrors.CurrencyCode?.toString())}
                        />
                    </div>
                </AdminResourceForm.Section>

                <AdminResourceForm.Footer
                    summary={
                        <>
                            {hasDurationSummary && (
                                <span className="admin-resource-form__summary-pill">
                                    {t("pages.admin.events.form.duration_summary", { minutes: parsedDuration })}
                                </span>
                            )}
                            {hasPricePreview && (
                                <span className="admin-resource-form__summary-price">
                                    {t("pages.admin.events.form.price_preview")}:{" "}
                                    <strong>{FormatPrice(parsedPrice, currencyCode)}</strong>
                                </span>
                            )}
                        </>
                    }
                    cancelLabel={t("pages.admin.events.form.cancel_button")}
                    onCancel={onCancel}
                    submitLabel={
                        loading
                            ? t("pages.admin.events.form.submitting_button")
                            : t("pages.admin.events.form.submit_button")
                    }
                    submitDisabled={isDisabled}
                    loading={isDisabled}
                />
            </AdminResourceForm>
        </div>
    );
}
