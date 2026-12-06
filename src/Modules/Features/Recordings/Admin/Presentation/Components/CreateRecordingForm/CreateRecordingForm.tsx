import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ValidationErrors } from "fluentvalidation-ts";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import SegmentedPillSelector from "@core/Presentation/Components/molecules/SegmentedPillSelector/SegmentedPillSelector";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";
import { FormatFileSize, FormatPrice } from "@core/Utils/Utils";
import { CreateRecordingEntity } from "@recordings/Domain/Entities/CreateRecordingEntity";
import { CurrencyIsoCode } from "@recordings/Domain/Enums/CurrencyIsoCode";
import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@recordings/Domain/Enums/RecordingType";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";
import "./CreateRecordingForm.scss";

export interface CreateRecordingFormProps {
    onSubmit: (recording: CreateRecordingEntity) => Promise<void>;
    onCancel?: () => void;
    loading: boolean;
    disabled?: boolean;
    error: RecordingsErrors | null;
    validationErrors: ValidationErrors<CreateRecordingEntity>;
}

const CURRENCY_OPTIONS = [
    { value: CurrencyIsoCode.EUR, label: CurrencyIsoCode.EUR },
    { value: CurrencyIsoCode.USD, label: CurrencyIsoCode.USD },
    { value: CurrencyIsoCode.ARS, label: CurrencyIsoCode.ARS },
] as const;

export default function CreateRecordingForm({
    onSubmit,
    onCancel,
    loading,
    disabled,
    error,
    validationErrors,
}: CreateRecordingFormProps) {
    const { t } = useTranslation();
    const isDisabled = loading || disabled;
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [type, setType] = useState<RecordingType>(RecordingType.MEDITACION);
    const [tier, setTier] = useState<RecordingTier>(RecordingTier.FREE);
    const [price, setPrice] = useState("");
    const [currencyCode, setCurrencyCode] = useState<CurrencyIsoCode>(CurrencyIsoCode.EUR);
    const [file, setFile] = useState<File | null>(null);

    const typeOptions = useMemo(() => [
        { value: RecordingType.MEDITACION, label: t(`pages.admin.recordings.form.types.${RecordingType.MEDITACION}`) },
        { value: RecordingType.MASTERCLASS, label: t(`pages.admin.recordings.form.types.${RecordingType.MASTERCLASS}`) },
        { value: RecordingType.TALLER, label: t(`pages.admin.recordings.form.types.${RecordingType.TALLER}`) },
        { value: RecordingType.CONSTELLATION, label: t(`pages.admin.recordings.form.types.${RecordingType.CONSTELLATION}`) },
    ], [t]);

    const tierOptions = useMemo(() => [
        { value: RecordingTier.FREE, label: t(`pages.admin.recordings.form.tiers.${RecordingTier.FREE}`) },
        { value: RecordingTier.PREMIUM, label: t(`pages.admin.recordings.form.tiers.${RecordingTier.PREMIUM}`) },
        { value: RecordingTier.DISCOUNT_FOR_MEMBERS, label: t(`pages.admin.recordings.form.tiers.${RecordingTier.DISCOUNT_FOR_MEMBERS}`) },
    ], [t]);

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
        if (isDisabled) return;

        await onSubmit({
            Name: name.trim(),
            Description: description.trim(),
            Type: type,
            Tier: tier,
            File: file && file.size > 0 ? file : null,
            Price: parseFloat(price) || 0,
            CurrencyCode: currencyCode,
        });
    };

    const parsedPrice = parseFloat(price);
    const hasPricePreview = price.trim() !== "" && Number.isFinite(parsedPrice) && parsedPrice > 0;
    const fileError = getValidationMessage(validationErrors.File?.toString());

    return (
        <div className="create-recording-form">
            <ErrorBox message={getDomainErrorMessage(error)} />

            <AdminResourceForm onSubmit={handleSubmit}>
                <AdminResourceForm.Section title={t("pages.admin.recordings.form.sections.details")}>
                    <PrimaryTextInput
                        name="Name"
                        label={t("pages.admin.recordings.form.name_label")}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={isDisabled}
                        required
                        error={getValidationMessage(validationErrors.Name?.toString())}
                    />

                    <PrimaryTextInput
                        name="Description"
                        label={t("pages.admin.recordings.form.description_label")}
                        as="textarea"
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        disabled={isDisabled}
                        required
                        error={getValidationMessage(validationErrors.Description?.toString())}
                    />
                </AdminResourceForm.Section>

                <AdminResourceForm.Section title={t("pages.admin.recordings.form.sections.classification")}>
                    <SegmentedPillSelector<RecordingType>
                        label={t("pages.admin.recordings.form.type_label")}
                        options={typeOptions}
                        value={type}
                        onChange={setType}
                        disabled={isDisabled}
                        wrap
                        error={getValidationMessage(validationErrors.Type?.toString())}
                    />

                    <SegmentedPillSelector<RecordingTier>
                        label={t("pages.admin.recordings.form.tier_label")}
                        options={tierOptions}
                        value={tier}
                        onChange={setTier}
                        disabled={isDisabled}
                        wrap
                        error={getValidationMessage(validationErrors.Tier?.toString())}
                    />
                </AdminResourceForm.Section>

                <AdminResourceForm.Section title={t("pages.admin.recordings.form.sections.pricing_and_file")}>
                    <div className="admin-resource-form__pricing-row">
                        <PrimaryTextInput
                            name="Price"
                            label={t("pages.admin.recordings.form.price_label")}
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
                            label={t("pages.admin.recordings.form.currency_label")}
                            options={CURRENCY_OPTIONS}
                            value={currencyCode}
                            onChange={setCurrencyCode}
                            disabled={isDisabled}
                            error={getValidationMessage(validationErrors.CurrencyCode?.toString())}
                        />
                    </div>

                    <div className="admin-resource-form__field">
                        <label htmlFor="recording-file" className="admin-resource-form__field-label">
                            {t("pages.admin.recordings.form.file_label")}
                        </label>
                        <div className={`admin-resource-form__file-picker ${fileError ? "is-invalid" : ""}`}>
                            <input
                                ref={fileInputRef}
                                id="recording-file"
                                name="File"
                                type="file"
                                className="admin-resource-form__file-input"
                                disabled={isDisabled}
                                onChange={(event) => setFile(event.target.files?.[0] ?? null)}
                            />
                            <PrimaryButton
                                type="button"
                                variant="primary-outline"
                                disabled={isDisabled}
                                label={
                                    file
                                        ? t("pages.admin.recordings.form.change_file_button")
                                        : t("pages.admin.recordings.form.choose_file_button")
                                }
                                onClick={() => fileInputRef.current?.click()}
                            />
                            <div className="admin-resource-form__file-meta">
                                {file ? (
                                    <>
                                        <span className="admin-resource-form__file-name">{file.name}</span>
                                        <span className="admin-resource-form__file-size">{FormatFileSize(file.size)}</span>
                                    </>
                                ) : (
                                    <span className="admin-resource-form__file-placeholder">
                                        {t("pages.admin.recordings.form.file_placeholder")}
                                    </span>
                                )}
                            </div>
                        </div>
                        {fileError && (
                            <div className="admin-resource-form__field-error" role="alert">
                                {fileError}
                            </div>
                        )}
                    </div>
                </AdminResourceForm.Section>

                <AdminResourceForm.Footer
                    summary={
                        <>
                            <span className="admin-resource-form__summary-pill">
                                {t(`pages.admin.recordings.form.types.${type}`)}
                            </span>
                            <span className="admin-resource-form__summary-pill">
                                {t(`pages.admin.recordings.form.tiers.${tier}`)}
                            </span>
                            {hasPricePreview && (
                                <span className="admin-resource-form__summary-price">
                                    {t("pages.admin.recordings.form.price_preview")}:{" "}
                                    <strong>{FormatPrice(parsedPrice, currencyCode)}</strong>
                                </span>
                            )}
                        </>
                    }
                    cancelLabel={t("pages.admin.recordings.form.cancel_button")}
                    onCancel={onCancel}
                    submitLabel={
                        loading
                            ? t("pages.admin.recordings.form.submitting_button")
                            : t("pages.admin.recordings.form.submit_button")
                    }
                    submitDisabled={isDisabled}
                    loading={isDisabled}
                />
            </AdminResourceForm>
        </div>
    );
}
