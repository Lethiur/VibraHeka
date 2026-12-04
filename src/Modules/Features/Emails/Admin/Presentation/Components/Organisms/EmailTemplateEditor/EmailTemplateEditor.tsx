import TextEditor from "@core/Presentation/Components/organisms/TextEditor/TextEditor";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import { EmailTemplate } from "@emails/Domain/Models/EmailTemplate";
import { UseGetEmailTemplateContent } from "@emails/Admin/Presentation/Hooks/UseGetEmailTemplateContent";
import { useEffect } from "react";
import Spinner from "react-bootstrap/Spinner";
import { useTranslation } from "react-i18next";

/**
 * Props for the EmailTemplateEditor component.
 */
interface EmailTemplateEditorProps {
    /**
     * The email template to edit.
     */
    template: EmailTemplate;
    /**
     * Callback function to save the editor content.
     */
    onSave: (json: string) => void;
    /**
     * Callback function to handle media uploads within the editor.
     */
    onUploadMedia: (file: File) => Promise<string>;
}

/**
 * Editor component for modifying email template content using a rich text editor.
 * @param props The component props.
 * @returns The rendered component.
 */
export default function EmailTemplateEditor({ template, onSave, onUploadMedia }: EmailTemplateEditorProps) {
    const { content, loading, error, GetContent } = UseGetEmailTemplateContent();
    const { t } = useTranslation();

    useEffect(() => {
        GetContent(template.ID);
    }, [template.ID]);

    if (loading) {
        return <div className="d-flex justify-content-center py-4">
            <Spinner animation="border" />
        </div>
    }

    return (
        <>
            <ErrorBox
                message={error
                    ? t(`errors.emails.${error}`, { defaultValue: t("errors.emails.GENERAL_ERROR") })
                    : null}
            />
            <TextEditor
                key={template.ID}
                content={content}
                onChange={() => { }}
                onSave={onSave}
                onMediaUpload={onUploadMedia}
            />
        </>
    );
}
