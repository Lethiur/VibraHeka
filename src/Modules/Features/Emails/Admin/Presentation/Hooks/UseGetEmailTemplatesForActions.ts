import { useCallback, useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseQuery from "@core/Presentation/Hooks/GenericUseQuery";
import { IGetTemplatesForActionUseCase } from "@emails/Admin/Application/UseCases/GetTemplatesForAction/IGetTemplatesForActionUseCase";
import { GetEmailTemplateForActionContext } from "@emails/Admin/Presentation/Context/GetEmailTemplateForAction";
import { EmailTemplateForAction } from "@emails/Domain/Models/EmailTemplateForAction";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";

export const EMAIL_TEMPLATES_FOR_ACTIONS_QUERY_KEY = ["emails", "templatesForActions"];

/**
 * Hook to get the email templates for actions.
 */
export default function useGetEmailTemplatesForActions() {
    const usecase: IGetTemplatesForActionUseCase = useContext(GetEmailTemplateForActionContext);
    const queryClient = useQueryClient();

    const { data, isLoading, error } = GenericUseQuery<EmailTemplateForAction[], EmailTemplateErrors>(
        EMAIL_TEMPLATES_FOR_ACTIONS_QUERY_KEY,
        () => usecase.execute(),
    );

    const GetTemplatesForActions = useCallback(
        () => queryClient.invalidateQueries({ queryKey: EMAIL_TEMPLATES_FOR_ACTIONS_QUERY_KEY }),
        [queryClient],
    );

    return {
        templates: data ?? [],
        loading: isLoading,
        error: error ?? null,
        GetTemplatesForActions,
    };
}
