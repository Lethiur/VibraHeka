import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import { EMAIL_TEMPLATES_QUERY_KEY } from "@emails/Admin/Presentation/Hooks/UseGetEmailTemplates";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";
import CreateTemplateSkeleton from "../../Application/Entities/TemplateSkeleton";
import { CreateTemplateSkeletonContext } from "../Context/CreateTemplateSkeletonContext";

/**
 * Custom hook to manage the creation of an email template skeleton.
 */
export default function UseCreateTemplateSkeleton() {
    const UseCase = useContext(CreateTemplateSkeletonContext);

    const mutation = GenericUseMutation<
        string,
        EmailTemplateErrors,
        string,
        CreateTemplateSkeleton
    >(
        ["emails", "createTemplateSkeleton"],
        (templateName) => UseCase.Execute(templateName),
        {
            fallbackError: EmailTemplateErrors.UNEXPECTED_SERVER_ERROR,
            invalidateQueryKeys: [EMAIL_TEMPLATES_QUERY_KEY],
        },
    );

    const CreateTemplateSkeleton = async (templateName: string): Promise<void> => {
        await mutation.executeResult(templateName);
    };

    return {
        templateId: mutation.data ?? null,
        loading: mutation.loading,
        error: mutation.error,
        validationErrors: mutation.validationErrors ?? {},
        CreateTemplateSkeleton,
        reset: mutation.reset,
    };
}
