import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import { EMAIL_TEMPLATE_CONTENT_QUERY_KEY } from "@emails/Admin/Presentation/Hooks/UseGetEmailTemplateContent";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";
import IChangeTemplateContentUseCase from "../../Application/UseCases/ChangeTemplateContent/IChangeTemplateContentUseCase";
import { ChangeTemplateContentContext } from "../Context/ChangeTemplateContentContext";

interface ChangeTemplateContentVariables {
    templateId: string;
    content: string;
}

export default function UseChangeTemplateContent() {
    const UseCase: IChangeTemplateContentUseCase = useContext(ChangeTemplateContentContext);

    const mutation = GenericUseMutation<void, EmailTemplateErrors, ChangeTemplateContentVariables>(
        ["emails", "changeTemplateContent"],
        ({ templateId, content }) => UseCase.Execute(templateId, content),
        {
            fallbackError: EmailTemplateErrors.UNEXPECTED_SERVER_ERROR,
            invalidateQueryKeys: ({ templateId }) => [EMAIL_TEMPLATE_CONTENT_QUERY_KEY(templateId)],
        },
    );

    const ChangeContent = (templateId: string, content: string) =>
        mutation.executeResult({ templateId, content });

    return {
        loading: mutation.loading,
        error: mutation.error,
        ChangeContent,
    };
}
