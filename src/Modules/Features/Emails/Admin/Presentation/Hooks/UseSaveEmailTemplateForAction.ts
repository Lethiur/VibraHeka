import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import ISaveTemplateForActionUseCase from "@emails/Admin/Application/UseCases/SaveTemplateForAction/ISaveTemplateForActionUseCase";
import { SaveTemplateForActionContext } from "@emails/Admin/Presentation/Context/SaveTemplateForActionContex";
import { EMAIL_TEMPLATES_FOR_ACTIONS_QUERY_KEY } from "@emails/Admin/Presentation/Hooks/UseGetEmailTemplatesForActions";
import { EmailTemplateForAction } from "@emails/Domain/Models/EmailTemplateForAction";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";

/**
 * Hook to save the email template for action.
 */
export default function UseSaveEmailTemplateForAction() {
    const usecase: ISaveTemplateForActionUseCase = useContext(SaveTemplateForActionContext);

    const mutation = GenericUseMutation<void, EmailTemplateErrors, EmailTemplateForAction>(
        ["emails", "saveTemplateForAction"],
        (template) => usecase.execute(template),
        {
            fallbackError: EmailTemplateErrors.UNEXPECTED_SERVER_ERROR,
            invalidateQueryKeys: [EMAIL_TEMPLATES_FOR_ACTIONS_QUERY_KEY],
        },
    );

    const SaveTemplateForAction = async (template: EmailTemplateForAction): Promise<void> => {
        await mutation.executeResult(template);
    };

    return {
        loading: mutation.loading,
        error: mutation.error,
        SaveTemplateForAction,
    };
}
