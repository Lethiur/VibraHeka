import { useContext } from "react";
import { ValidationErrors } from "fluentvalidation-ts";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import { CreateTherapistUseCaseContext } from "@therapist/Admin/Presentation/Context/CreateTherapistUseCaseContext";
import { IAddTherapistUseCase } from "@therapist/Admin/Application/UseCases/AddTherapist/IAddTherapistUseCase";
import { THERAPISTS_QUERY_KEY } from "@therapist/Admin/Presentation/Hooks/UseGetTherapistUseCase";
import { CreateTherapistEntity } from "@therapist/Domain/Entities/CreateTherapistEntity";
import { TherapistsErrors } from "@therapist/Domain/Errors/TherapistsErrors";

interface UseAddTherapistReturn {
    loading: boolean;
    therapistID: string;
    error: TherapistsErrors | null;
    formErrors: ValidationErrors<CreateTherapistEntity>;
    AddTherapist: (data: CreateTherapistEntity) => Promise<void>;
}

export default function UseAddTherapistUseCase(): UseAddTherapistReturn {
    const context: IAddTherapistUseCase = useContext(CreateTherapistUseCaseContext);

    const mutation = GenericUseMutation<string, TherapistsErrors, CreateTherapistEntity>(
        ["admin", "addTherapist"],
        (data) => context.execute(data),
        {
            fallbackError: TherapistsErrors.GENERAL_ERROR,
            invalidateQueryKeys: [THERAPISTS_QUERY_KEY],
        },
    );

    const AddTherapist = async (data: CreateTherapistEntity): Promise<void> => {
        await mutation.executeResult(data);
    };

    return {
        loading: mutation.loading,
        therapistID: mutation.data ?? "",
        formErrors: mutation.validationErrors ?? {},
        error: mutation.error,
        AddTherapist,
    };
}
