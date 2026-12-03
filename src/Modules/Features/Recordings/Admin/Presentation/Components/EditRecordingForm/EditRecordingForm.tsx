import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { UpdateRecordingEntity } from "@recordings/Domain/Entities/UpdateRecordingEntity";
import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@recordings/Domain/Enums/RecordingType";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";
import "./EditRecordingForm.scss";

export interface EditRecordingFormProps {
    recording: RecordingEntity;
    onSubmit: (recording: UpdateRecordingEntity) => Promise<void>;
    onCancel: () => void;
    loading: boolean;
    error: RecordingsErrors | null;
    validationErrors: ValidationErrors<UpdateRecordingEntity>;
}

export default function EditRecordingForm({
    recording,
    onSubmit,
    onCancel,
    loading,
    error,
    validationErrors,
}: EditRecordingFormProps) {
    const { t } = useTranslation();

    const [name, setName] = useState(recording.Name);
    const [description, setDescription] = useState(recording.Description);
    const [type, setType] = useState<RecordingType>(recording.Type);
    const [tier, setTier] = useState<RecordingTier>(recording.Tier);

    useEffect(() => {
        setName(recording.Name);
        setDescription(recording.Description);
        setType(recording.Type);
        setTier(recording.Tier);
    }, [recording]);

    const getValidationMessage = (errorCode?: string): string | undefined => {
        if (!errorCode) return undefined;
        return t(`errors.recordings.${errorCode}`);
    };

    const getDomainErrorMessage = (errorCode: RecordingsErrors | null): string | null => {
        if (!errorCode) return null;
        return t(`errors.recordings.${errorCode}`);
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
        event.preventDefault();
        if (loading) return;

        await onSubmit({
            Id: recording.Id,
            Name: name.trim(),
            Description: description.trim(),
            Type: type,
            Tier: tier,
        });
    };

    return (
        <section className="edit-recording-form">
            <ErrorBox message={getDomainErrorMessage(error)} />

            <Form onSubmit={handleSubmit} noValidate className="edit-recording-form__body">
                <PrimaryTextInput
                    name="EditRecordingName"
                    label={t("pages.admin.recordings.form.name_label")}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={loading}
                    required
                    error={getValidationMessage(validationErrors.Name?.toString())}
                />

                <PrimaryTextInput
                    name="EditRecordingDescription"
                    label={t("pages.admin.recordings.form.description_label")}
                    as="textarea"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={loading}
                    required
                    error={getValidationMessage(validationErrors.Description?.toString())}
                />

                <Form.Group controlId="EditRecordingType">
                    <Form.Label>{t("pages.admin.recordings.form.type_label")}</Form.Label>
                    <Form.Select
                        name="Type"
                        value={type}
                        onChange={(e) => setType(Number(e.target.value) as RecordingType)}
                        disabled={loading}
                        isInvalid={!!validationErrors.Type}
                        required
                    >
                        <option value={RecordingType.MEDITACION}>{t(`pages.admin.recordings.form.types.${RecordingType.MEDITACION}`)}</option>
                        <option value={RecordingType.MASTERCLASS}>{t(`pages.admin.recordings.form.types.${RecordingType.MASTERCLASS}`)}</option>
                        <option value={RecordingType.TALLER}>{t(`pages.admin.recordings.form.types.${RecordingType.TALLER}`)}</option>
                        <option value={RecordingType.CONSTELLATION}>{t(`pages.admin.recordings.form.types.${RecordingType.CONSTELLATION}`)}</option>
                    </Form.Select>
                    {validationErrors.Type && (
                        <Form.Control.Feedback type="invalid">
                            {getValidationMessage(validationErrors.Type?.toString())}
                        </Form.Control.Feedback>
                    )}
                </Form.Group>

                <Form.Group controlId="EditRecordingTier">
                    <Form.Label>{t("pages.admin.recordings.form.tier_label")}</Form.Label>
                    <Form.Select
                        name="Tier"
                        value={tier}
                        onChange={(e) => setTier(Number(e.target.value) as RecordingTier)}
                        disabled={loading}
                        isInvalid={!!validationErrors.Tier}
                        required
                    >
                        <option value={RecordingTier.FREE}>{t(`pages.admin.recordings.form.tiers.${RecordingTier.FREE}`)}</option>
                        <option value={RecordingTier.PREMIUM}>{t(`pages.admin.recordings.form.tiers.${RecordingTier.PREMIUM}`)}</option>
                        <option value={RecordingTier.DISCOUNT_FOR_MEMBERS}>{t(`pages.admin.recordings.form.tiers.${RecordingTier.DISCOUNT_FOR_MEMBERS}`)}</option>
                    </Form.Select>
                    {validationErrors.Tier && (
                        <Form.Control.Feedback type="invalid">
                            {getValidationMessage(validationErrors.Tier?.toString())}
                        </Form.Control.Feedback>
                    )}
                </Form.Group>

                <div className="edit-recording-form__actions">
                    <PrimaryButton
                        type="button"
                        variant="dark-outline"
                        disabled={loading}
                        label={t("pages.admin.recordings.edit_modal.cancel_button")}
                        onClick={onCancel}
                    />
                    <PrimaryButton
                        type="submit"
                        disabled={loading}
                        label={loading
                            ? t("pages.admin.recordings.edit_modal.submitting_button")
                            : t("pages.admin.recordings.edit_modal.submit_button")}
                    />
                </div>
            </Form>
        </section>
    );
}
