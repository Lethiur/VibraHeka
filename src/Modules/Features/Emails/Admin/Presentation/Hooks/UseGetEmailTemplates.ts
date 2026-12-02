import { useCallback, useContext, useRef, useState } from "react";
import { IGetAllTemplatesUseCase } from "@emails/Admin/Application/UseCases/GetAllTemplates/IGetAllTemplatesUseCase";
import { GetEmailTemplatsContext } from "@emails/Admin/Presentation/Context/GetEmailTemplatesContext";
import { EmailTemplate } from "@emails/Domain/Models/EmailTemplate";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";
import { Result } from "neverthrow";

export default function UseGetEmailTemplates() {
    const UseCase: IGetAllTemplatesUseCase = useContext(GetEmailTemplatsContext);

    const [templates, setTemplates] = useState<EmailTemplate[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<EmailTemplateErrors | null>(null);
    const inFlightRef = useRef<boolean>(false);

    const GetTemplates = useCallback(async () => {
        if (inFlightRef.current) return;
        inFlightRef.current = true;
        setLoading(true);
        setError(null);
        try {
            const result: Result<EmailTemplate[], EmailTemplateErrors> = await UseCase.execute();
            result.match(
                (items) => setTemplates(items),
                (err) => setError(err)
            );
        } finally {
            setLoading(false);
            inFlightRef.current = false;
        }
    }, [UseCase]);

    const addTemplateInMemory = useCallback((template: EmailTemplate) => {
        setTemplates((prev) => [template, ...prev.filter((t) => t.ID !== template.ID)]);
        setError(null);
    }, []);

    return {
        templates,
        loading,
        error,
        GetTemplates,
        addTemplateInMemory,
    };
}
