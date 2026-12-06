import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import UseCreateTemplateSkeleton from "@emails/Admin/Presentation/Hooks/UseCreateTemplateSkeleton";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";

interface CreateTemplateFormProps {
    onTemplateSaved: (templateID: string, templateName: string) => void;
    onCancel?: () => void;
}

export default function CreateTemplateForm({ onTemplateSaved, onCancel }: CreateTemplateFormProps) {
    const { t } = useTranslation();
    const { CreateTemplateSkeleton, loading, error, validationErrors, templateId } = UseCreateTemplateSkeleton();
    const [templateName, setTemplateName] = useState("");
    const processedTemplateIdRef = useRef<string | null>(null);
    const submittedNameRef = useRef<string>("");

    useEffect(() => {
        if (templateId && templateId !== processedTemplateIdRef.current) {
            processedTemplateIdRef.current = templateId;
            onTemplateSaved(templateId, submittedNameRef.current);
            setTemplateName("");
        }
    }, [templateId, onTemplateSaved]);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (loading) return;
        submittedNameRef.current = templateName.trim();
        await CreateTemplateSkeleton(submittedNameRef.current);
    };

    const nameError = validationErrors.Name
        ? t(`errors.emails.${validationErrors.Name}`, { defaultValue: "El nombre de la plantilla es obligatorio." })
        : undefined;

    return (
        <AdminResourceForm onSubmit={handleSubmit}>
            <ErrorBox message={error ? t(`errors.emails.${error}`, { defaultValue: String(error) }) : null} />

            <AdminResourceForm.Section>
                <PrimaryTextInput
                    label={t("pages.admin.emails.form.name_label")}
                    name="templateName"
                    value={templateName}
                    onChange={(e) => setTemplateName(e.target.value)}
                    disabled={loading}
                    error={nameError}
                />
            </AdminResourceForm.Section>

            <AdminResourceForm.Footer
                cancelLabel={t("pages.admin.emails.form.cancel_button")}
                onCancel={onCancel}
                submitLabel={t("pages.admin.emails.form.submit_button")}
                submitDisabled={loading}
                loading={loading}
            />
        </AdminResourceForm>
    );
}
