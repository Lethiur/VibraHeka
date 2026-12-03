import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { UpdateEventEntity } from "@events/Domain/Entities/UpdateEventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import "./EditEventForm.scss";

export interface EditEventFormProps {
    event: EventEntity;
    onSubmit: (event: UpdateEventEntity) => Promise<void>;
    onCancel: () => void;
    loading: boolean;
    error: EventsErrors | null;
    validationErrors: ValidationErrors<UpdateEventEntity>;
}

const DEFAULT_TIMEZONES = [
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

function toDateTimeLocalValue(isoDate: string): string {
    if (!isoDate) return "";
    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) return "";

    const pad = (value: number): string => String(value).padStart(2, "0");
    const year = parsed.getFullYear();
    const month = pad(parsed.getMonth() + 1);
    const day = pad(parsed.getDate());
    const hours = pad(parsed.getHours());
    const minutes = pad(parsed.getMinutes());
    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export default function EditEventForm({
    event,
    onSubmit,
    onCancel,
    loading,
    error,
    validationErrors,
}: EditEventFormProps) {
    const { t } = useTranslation();

    const [eventName, setEventName] = useState(event.EventName);
    const [eventDescription, setEventDescription] = useState(event.EventDescription);
    const [eventDate, setEventDate] = useState(() => toDateTimeLocalValue(event.EventDateUtc));
    const [duration, setDuration] = useState(String(event.Duration || ""));
    const [eventTimezone, setEventTimezone] = useState(event.EventTimezone);

    useEffect(() => {
        setEventName(event.EventName);
        setEventDescription(event.EventDescription);
        setEventDate(toDateTimeLocalValue(event.EventDateUtc));
        setDuration(String(event.Duration || ""));
        setEventTimezone(event.EventTimezone);
    }, [event]);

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
        if (loading) return;

        const parsedDate = eventDate ? new Date(eventDate) : null;
        const isoDate = parsedDate && !Number.isNaN(parsedDate.getTime())
            ? parsedDate.toISOString()
            : "";

        await onSubmit({
            EventID: event.EventID,
            EventName: eventName.trim(),
            EventDescription: eventDescription.trim(),
            EventDate: isoDate,
            Duration: parseInt(duration, 10) || 0,
            EventTimezone: eventTimezone.trim(),
        });
    };

    const hasCustomTimezone =
        eventTimezone !== "" && !DEFAULT_TIMEZONES.some((tz) => tz.value === eventTimezone);

    return (
        <section className="edit-event-form">
            <ErrorBox message={getDomainErrorMessage(error)} />

            <Form onSubmit={handleSubmit} noValidate className="edit-event-form__body">
                <PrimaryTextInput
                    name="EditEventName"
                    label={t("pages.admin.events.form.name_label")}
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    disabled={loading}
                    required
                    error={getValidationMessage(validationErrors.EventName?.toString())}
                />

                <PrimaryTextInput
                    name="EditEventDescription"
                    label={t("pages.admin.events.form.description_label")}
                    as="textarea"
                    rows={3}
                    value={eventDescription}
                    onChange={(e) => setEventDescription(e.target.value)}
                    disabled={loading}
                    required
                    error={getValidationMessage(validationErrors.EventDescription?.toString())}
                />

                <Form.Group controlId="EditEventDate" className="mb-3">
                    <Form.Label>{t("pages.admin.events.form.date_label")}</Form.Label>
                    <Form.Control
                        name="EventDate"
                        type="datetime-local"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        required
                        disabled={loading}
                        isInvalid={!!validationErrors.EventDate}
                    />
                    {validationErrors.EventDate && (
                        <Form.Control.Feedback type="invalid">
                            {getValidationMessage(validationErrors.EventDate?.toString())}
                        </Form.Control.Feedback>
                    )}
                </Form.Group>

                <Form.Group controlId="EditEventDuration" className="mb-3">
                    <Form.Label>{t("pages.admin.events.form.duration_label")}</Form.Label>
                    <Form.Control
                        name="Duration"
                        type="number"
                        min="1"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        required
                        disabled={loading}
                        isInvalid={!!validationErrors.Duration}
                    />
                    {validationErrors.Duration && (
                        <Form.Control.Feedback type="invalid">
                            {getValidationMessage(validationErrors.Duration?.toString())}
                        </Form.Control.Feedback>
                    )}
                </Form.Group>

                <Form.Group controlId="EditEventTimezone" className="mb-3">
                    <Form.Label>{t("pages.admin.events.form.timezone_label")}</Form.Label>
                    <Form.Select
                        name="EventTimezone"
                        value={eventTimezone}
                        onChange={(e) => setEventTimezone(e.target.value)}
                        required
                        disabled={loading}
                        isInvalid={!!validationErrors.EventTimezone}
                    >
                        <option value="">{t("pages.admin.events.form.timezone_placeholder")}</option>
                        {hasCustomTimezone && (
                            <option value={eventTimezone}>{eventTimezone}</option>
                        )}
                        {DEFAULT_TIMEZONES.map((tz) => (
                            <option key={tz.value} value={tz.value}>
                                {tz.label}
                            </option>
                        ))}
                    </Form.Select>
                    {validationErrors.EventTimezone && (
                        <Form.Control.Feedback type="invalid">
                            {getValidationMessage(validationErrors.EventTimezone?.toString())}
                        </Form.Control.Feedback>
                    )}
                </Form.Group>

                <div className="edit-event-form__actions">
                    <PrimaryButton
                        type="button"
                        variant="dark-outline"
                        disabled={loading}
                        label={t("pages.admin.events.edit_modal.cancel_button")}
                        onClick={onCancel}
                    />
                    <PrimaryButton
                        type="submit"
                        disabled={loading}
                        label={loading
                            ? t("pages.admin.events.edit_modal.submitting_button")
                            : t("pages.admin.events.edit_modal.submit_button")}
                    />
                </div>
            </Form>
        </section>
    );
}
