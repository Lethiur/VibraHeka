import React, { useState } from "react";
import "./CreateTherapistForm.scss";
import TimezoneSelect from 'react-timezone-select';
import { ValidationErrors } from "fluentvalidation-ts";
import { CreateTherapistEntity } from "@therapist/Domain/Entities/CreateTherapistEntity";
import { useTranslation } from "react-i18next";
import { Form } from "react-bootstrap";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";

export interface CreateTherapistFormProps {
    onSubmit: (data: CreateTherapistEntity) => Promise<void>;
    onCancel?: () => void;
    isSubmitting: boolean;
    errors: ValidationErrors<CreateTherapistEntity>;
}

export default function CreateTherapistForm({
    onSubmit,
    onCancel,
    isSubmitting,
    errors,
}: CreateTherapistFormProps) {
    const { t } = useTranslation();
    const [timezone, setTimezone] = useState(
        Intl.DateTimeFormat().resolvedOptions().timeZone
    );
    const [localErrors, setLocalErrors] = useState<Partial<Record<keyof CreateTherapistEntity, string>>>({});

    const clearLocalError = (field: keyof CreateTherapistEntity) => {
        setLocalErrors((prev) => {
            if (!prev[field]) return prev;
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    async function onSubmitForm(event: React.FormEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();
        if (isSubmitting) return;

        const formData = new FormData(event.currentTarget);
        const data: CreateTherapistEntity = {
            FirstName: ((formData.get('firstName') as string) || "").trim(),
            LastName: ((formData.get('lastName') as string) || "").trim(),
            MiddleName: ((formData.get('middleName') as string) || "").trim(),
            Bio: ((formData.get('bio') as string) || "").trim(),
            PhoneNumber: ((formData.get('phoneNumber') as string) || "").trim(),
            Email: ((formData.get('email') as string) || "").trim(),
            TimezoneID: timezone || ((formData.get('timezone') as string) || "").trim(),
        };

        const nextErrors: Partial<Record<keyof CreateTherapistEntity, string>> = {};
        if (!data.Email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.Email)) {
            nextErrors.Email = "Introduce un correo electrónico válido.";
        }
        if (!data.PhoneNumber) {
            nextErrors.PhoneNumber = "El teléfono es obligatorio.";
        }
        if (!data.FirstName || data.FirstName.length < 2) {
            nextErrors.FirstName = "El nombre es obligatorio.";
        }
        if (!data.MiddleName || data.MiddleName.length < 2) {
            nextErrors.MiddleName = "El primer apellido es obligatorio.";
        }
        if (!data.LastName || data.LastName.length < 2) {
            nextErrors.LastName = "El segundo apellido es obligatorio.";
        }

        if (Object.keys(nextErrors).length > 0) {
            setLocalErrors(nextErrors);
            return;
        }

        setLocalErrors({});
        await onSubmit(data);
    }

    return (
        <section className="create-therapist-form vh-surface-card p-4">
            <div className="create-therapist-form__header">
                <h1>{t('pages.admin.therapists.form.title')}</h1>
                <p>{t('pages.admin.therapists.form.description')}</p>
            </div>

            <AdminResourceForm id="createTherapistForm" onSubmit={onSubmitForm}>
                <AdminResourceForm.Section title={t('pages.admin.therapists.form.sections.contact')}>
                    <div className="admin-resource-form__grid-2">
                        <PrimaryTextInput
                            name="email"
                            type="email"
                            label={t('pages.admin.therapists.form.email_label')}
                            disabled={isSubmitting}
                            onChange={() => clearLocalError("Email")}
                            error={localErrors.Email ?? errors.Email?.toString()}
                            required
                        />
                        <PrimaryTextInput
                            name="phoneNumber"
                            type="tel"
                            label={t('pages.admin.therapists.form.phone_label')}
                            disabled={isSubmitting}
                            onChange={() => clearLocalError("PhoneNumber")}
                            error={localErrors.PhoneNumber ?? errors.PhoneNumber?.toString()}
                            required
                        />
                    </div>
                </AdminResourceForm.Section>

                <AdminResourceForm.Section title={t('pages.admin.therapists.form.sections.identity')}>
                    <div className="admin-resource-form__grid-3">
                        <PrimaryTextInput
                            name="firstName"
                            label={t('pages.admin.therapists.form.name_label')}
                            disabled={isSubmitting}
                            onChange={() => clearLocalError("FirstName")}
                            error={localErrors.FirstName ?? errors.FirstName?.toString()}
                            required
                        />
                        <PrimaryTextInput
                            name="middleName"
                            label={t('pages.admin.therapists.form.middle_name_label')}
                            disabled={isSubmitting}
                            onChange={() => clearLocalError("MiddleName")}
                            error={localErrors.MiddleName ?? errors.MiddleName?.toString()}
                            required
                        />
                        <PrimaryTextInput
                            name="lastName"
                            label={t('pages.admin.therapists.form.last_name_label')}
                            disabled={isSubmitting}
                            onChange={() => clearLocalError("LastName")}
                            error={localErrors.LastName ?? errors.LastName?.toString()}
                            required
                        />
                    </div>
                </AdminResourceForm.Section>

                <AdminResourceForm.Section title={t('pages.admin.therapists.form.sections.timezone')}>
                    <Form.Group className="timezone-field admin-resource-form__field">
                        <Form.Label className="admin-resource-form__field-label">
                            {t('pages.admin.therapists.form.timezone_label')}
                        </Form.Label>
                        <TimezoneSelect
                            form="createTherapistForm"
                            name="timezone"
                            value={timezone}
                            onChange={(value) => setTimezone(value.value)}
                            isLoading={isSubmitting}
                            required
                        />
                    </Form.Group>
                </AdminResourceForm.Section>

                <AdminResourceForm.Footer
                    cancelLabel={t('pages.admin.therapists.form.cancel_button')}
                    onCancel={onCancel}
                    submitLabel={t('pages.admin.therapists.form.submit_button')}
                    submitDisabled={isSubmitting}
                    loading={isSubmitting}
                />
            </AdminResourceForm>
        </section>
    );
}
