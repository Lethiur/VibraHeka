import { useCallback, useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Result } from "neverthrow";
import GenericUseQuery from "@core/Presentation/Hooks/GenericUseQuery";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";
import { IGetEmailTemplateContentUseCase } from "../../Application/UseCases/GetEmailTemplateContent/IGetEmailTemplateContentUseCase";
import { GetEmailTemplateContentContext } from "../Context/GetEmailTemplateContentContext";

export const EMAIL_TEMPLATE_CONTENT_QUERY_KEY = (templateId: string) => [
    "emails",
    "templateContent",
    templateId,
];

export function UseGetEmailTemplateContent(templateId?: string) {
    const UseCase: IGetEmailTemplateContentUseCase = useContext(GetEmailTemplateContentContext);
    const queryClient = useQueryClient();

    const { data, isLoading, error } = GenericUseQuery<string, EmailTemplateErrors>(
        EMAIL_TEMPLATE_CONTENT_QUERY_KEY(templateId ?? ""),
        () => UseCase.Execute(templateId!) as Promise<Result<string, EmailTemplateErrors>>,
        { enabled: Boolean(templateId) },
    );

    const refetch = useCallback(
        () => queryClient.invalidateQueries({
            queryKey: EMAIL_TEMPLATE_CONTENT_QUERY_KEY(templateId ?? ""),
        }),
        [queryClient, templateId],
    );

    return {
        content: data ?? "",
        loading: isLoading,
        error: error ?? null,
        refetch,
    };
}
