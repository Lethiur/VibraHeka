import { useCallback, useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseQuery from "@core/Presentation/Hooks/GenericUseQuery";
import { GetTherapistUseCaseContext } from "@therapist/Admin/Presentation/Context/GetTherapistUseCaseContext";
import { IGetTherapistsUseCase } from "@therapist/Admin/Application/UseCases/GetTherapist/IGetTherapistsUseCase";
import Therapist from "@therapist/Domain/Entities/Therapist";
import { TherapistsErrors } from "@therapist/Domain/Errors/TherapistsErrors";

export const THERAPISTS_QUERY_KEY = ["admin", "therapists"];

interface UseTherapistReturn {
    BackendTherapistList: Therapist[] | null;
    Loading: boolean;
    Error: TherapistsErrors | null;
    GetTherapists: () => Promise<void>;
    AddTherapistInMemory: (therapist: Therapist) => void;
}

export default function UseGetTherapistUseCase(): UseTherapistReturn {
    const context: IGetTherapistsUseCase = useContext(GetTherapistUseCaseContext);
    const queryClient = useQueryClient();

    const { data, isLoading, error } = GenericUseQuery<Therapist[], TherapistsErrors>(
        THERAPISTS_QUERY_KEY,
        () => context.execute(),
    );

    const GetTherapists = useCallback(
        () => queryClient.invalidateQueries({ queryKey: THERAPISTS_QUERY_KEY }),
        [queryClient],
    );

    const AddTherapistInMemory = useCallback(
        (therapist: Therapist): void => {
            queryClient.setQueryData<Therapist[]>(THERAPISTS_QUERY_KEY, (prev) => [
                therapist,
                ...(prev ?? []).filter((item) => item.Id !== therapist.Id),
            ]);
        },
        [queryClient],
    );

    return {
        BackendTherapistList: data ?? [],
        Loading: isLoading,
        Error: error ?? null,
        GetTherapists,
        AddTherapistInMemory,
    };
}
