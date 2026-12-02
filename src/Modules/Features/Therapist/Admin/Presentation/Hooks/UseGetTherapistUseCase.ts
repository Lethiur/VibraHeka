import { useCallback, useContext, useState } from "react";
import { GetTherapistUseCaseContext } from "@therapist/Admin/Presentation/Context/GetTherapistUseCaseContext";
import { IGetTherapistsUseCase } from "@therapist/Admin/Application/UseCases/GetTherapist/IGetTherapistsUseCase";
import Therapist from "@therapist/Domain/Entities/Therapist";
import { Result } from "neverthrow";
import { TherapistsErrors } from "@therapist/Domain/Errors/TherapistsErrors";

interface UseTherapistReturn {
    BackendTherapistList: Therapist[] | null;
    Loading: boolean;
    Error: TherapistsErrors | null;
    GetTherapists: () => Promise<void>;
    AddTherapistInMemory: (therapist: Therapist) => void;
}

export default function UseGetTherapistUseCase(): UseTherapistReturn {
    const context: IGetTherapistsUseCase = useContext(GetTherapistUseCaseContext);

    const [TherapistList, setTherapistList] = useState<Therapist[]>([]);
    const [Loading, setLoading] = useState(false);
    const [Error, setError] = useState<TherapistsErrors | null>(null);

    const GetTherapists = useCallback(async (): Promise<void> => {
        setLoading(true);
        const result: Result<Therapist[], TherapistsErrors> = await context.execute();
        result.match((therapists) => setTherapistList(therapists), (err) => setError(err));
        setLoading(false);
    }, [context]);

    const AddTherapistInMemory = useCallback((therapist: Therapist): void => {
        setTherapistList((prev) => [therapist, ...prev.filter((item) => item.Id !== therapist.Id)]);
    }, []);

    return { BackendTherapistList: TherapistList, Loading, Error, GetTherapists, AddTherapistInMemory };
}
