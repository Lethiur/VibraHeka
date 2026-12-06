import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import SegmentedPillSelector from "@core/Presentation/Components/molecules/SegmentedPillSelector/SegmentedPillSelector";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";
import {
    DEFAULT_TIMEZONE_OPTIONS,
    SUPPORTED_CURRENCY_OPTIONS,
} from "@core/Utils/Utils";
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

function getDefaultTimezone(): string {
    try {
        const localTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (DEFAULT_TIMEZONE_OPTIONS.some((option) => option.value === localTimezone)) {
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
    const defaultTimezone = getDefaultTimezone();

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

        const formData = new FormData(e.currentTarget);
        await onSubmit({
            EventName: ((formData.get("EventName") as string) ?? "").trim(),
            EventDescription: ((formData.get("EventDescription") as string) ?? "").trim(),
            EventDate: (formData.get("EventDate") as string) ?? "",
            Duration: parseInt((formData.get("Duration") as string) ?? "", 10) || 0,
            EventTimezone: (formData.get("EventTimezone") as string) ?? "",
            Price: parseFloat((formData.get("Price") as string) ?? "") || 0,
            CurrencyCode: ((formData.get("CurrencyCode") as CurrencyIsoCode) || CurrencyIsoCode.EUR),
        });
    };

    return (
        <div className="create-event-form">
            <ErrorBox message={getDomainErrorMessage(error)} />

            <AdminResourceForm onSubmit={handleSubmit}>
                <AdminResourceForm.Section title={t("pages.admin.events.form.sections.details")}>
                    <PrimaryTextInput
                        name="EventName"
                        label={t("pages.admin.events.form.name_label")}
                        disabled={isDisabled}
                        required
                        error={getValidationMessage(validationErrors.EventName?.toString())}
                    />

                    <PrimaryTextInput
                        name="EventDescription"
                        label={t("pages.admin.events.form.description_label")}
                        as="textarea"
                        rows={3}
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
                            disabled={isDisabled}
                            required
                            error={getValidationMessage(validationErrors.EventDate?.toString())}
                        />

                        <PrimaryTextInput
                            name="Duration"
                            label={t("pages.admin.events.form.duration_label")}
                            type="number"
                            min="1"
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
                                defaultValue={defaultTimezone}
                                required
                                disabled={isDisabled}
                                isInvalid={!!validationErrors.EventTimezone}
                            >
                                <option value="">{t("pages.admin.events.form.timezone_placeholder")}</option>
                                {DEFAULT_TIMEZONE_OPTIONS.map((timezone) => (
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
                            disabled={isDisabled}
                            required
                            error={getValidationMessage(validationErrors.Price?.toString())}
                        />

                        <SegmentedPillSelector<string>
                            name="CurrencyCode"
                            label={t("pages.admin.events.form.currency_label")}
                            options={SUPPORTED_CURRENCY_OPTIONS}
                            defaultValue={CurrencyIsoCode.EUR}
                            disabled={isDisabled}
                            error={getValidationMessage(validationErrors.CurrencyCode?.toString())}
                        />
                    </div>
                </AdminResourceForm.Section>

                <AdminResourceForm.Footer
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
