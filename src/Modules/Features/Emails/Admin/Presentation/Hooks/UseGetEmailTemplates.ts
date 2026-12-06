import { useCallback, useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseQuery from "@core/Presentation/Hooks/GenericUseQuery";
import { IGetAllTemplatesUseCase } from "@emails/Admin/Application/UseCases/GetAllTemplates/IGetAllTemplatesUseCase";
import { GetEmailTemplatsContext } from "@emails/Admin/Presentation/Context/GetEmailTemplatesContext";
import { EmailTemplate } from "@emails/Domain/Models/EmailTemplate";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";

export const EMAIL_TEMPLATES_QUERY_KEY = ["emails", "templates"];

export default function UseGetEmailTemplates() {
    const UseCase: IGetAllTemplatesUseCase = useContext(GetEmailTemplatsContext);
    const queryClient = useQueryClient();

    const { data, isLoading, error } = GenericUseQuery<EmailTemplate[], EmailTemplateErrors>(
        EMAIL_TEMPLATES_QUERY_KEY,
        () => UseCase.execute(),
    );

    const GetTemplates = useCallback(
        () => queryClient.invalidateQueries({ queryKey: EMAIL_TEMPLATES_QUERY_KEY }),
        [queryClient],
    );

    const addTemplateInMemory = useCallback(
        (template: EmailTemplate) => {
            queryClient.setQueryData<EmailTemplate[]>(EMAIL_TEMPLATES_QUERY_KEY, (prev) => [
                template,
                ...(prev ?? []).filter((t) => t.ID !== template.ID),
            ]);
        },
        [queryClient],
    );

    return {
        templates: data ?? [],
        loading: isLoading,
        error: error ?? null,
        GetTemplates,
        addTemplateInMemory,
    };
}
