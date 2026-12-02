import { Form } from "react-bootstrap";
import UseCreateTemplateSkeleton from "@emails/Admin/Presentation/Hooks/UseCreateTemplateSkeleton";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import { useTranslation } from "react-i18next";
import React, { useEffect, useRef, useState } from "react";

interface CreateTemplateFormProps {
    onTemplateSaved: (templateID: string, templateName: string) => void;
}

export default function CreateTemplateForm({ onTemplateSaved }: CreateTemplateFormProps) {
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
        submittedNameRef.current = templateName.trim();
        await CreateTemplateSkeleton(submittedNameRef.current);
    };

    const nameError = validationErrors.Name
        ? t(`errors.emails.${validationErrors.Name}`, { defaultValue: "El nombre de la plantilla es obligatorio." })
        : undefined;

    return (
        <Form noValidate onSubmit={handleSubmit} className="d-flex flex-column gap-3">
            <ErrorBox message={error ? t(`errors.emails.${error}`, { defaultValue: String(error) }) : null} />

            <PrimaryTextInput
                label={t("pages.admin.emails.form.name_label")}
                name="templateName"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                disabled={loading}
                error={nameError}
            />

            <PrimaryButton
                label={t("pages.admin.emails.form.submit_button")}
                type="submit"
                variant="primary"
                disabled={loading}
                fullWidth={true}
            />
        </Form>
    );
}
