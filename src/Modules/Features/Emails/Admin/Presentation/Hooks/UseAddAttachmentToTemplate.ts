import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";
import addAttachmentToTemplateContext from "../Context/AddAttachmentToTemplateContext";

interface AddAttachmentVariables {
    templateId: string;
    attachment: File;
}

export default function UseAddAttachmentToTemplate() {
    const UseCase = useContext(addAttachmentToTemplateContext);

    const mutation = GenericUseMutation<string, EmailTemplateErrors, AddAttachmentVariables>(
        ["emails", "addAttachment"],
        ({ templateId, attachment }) => UseCase.Execute(templateId, attachment, attachment.name),
        {
            fallbackError: EmailTemplateErrors.UNEXPECTED_SERVER_ERROR,
        },
    );

    const AddAttachmentToTemplate = (templateId: string, attachment: File): Promise<string> =>
        mutation.executeAsync({ templateId, attachment });

    return {
        loading: mutation.loading,
        error: mutation.error,
        AddAttachmentToTemplate,
    };
}
