import UseGetTherapistUseCase from "@therapist/Admin/Presentation/Hooks/UseGetTherapistUseCase";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { CreateTherapistEntity } from "@therapist/Domain/Entities/CreateTherapistEntity";
import Therapist from "@therapist/Domain/Entities/Therapist";
import CreateTherapistForm
    from "@therapist/Admin/Presentation/Components/Organisms/CreateTherapistForm/CreateTherapistForm";
import TherapistList from "@therapist/Admin/Presentation/Components/Organisms/TherapistList/TherapistList";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import UseAddTherapistUseCase from "@therapist/Admin/Presentation/Hooks/UseAddTherapistUseCase";

export default function TherapistIndex() {
    const { t } = useTranslation();
    const {
        BackendTherapistList,
        GetTherapists,
        AddTherapistInMemory,
        Loading: loadingTherapists,
        Error: errorGettingTherapists,
    } = UseGetTherapistUseCase();
    const {
        loading: LoadingAddTherapist,
        error: errorAddingTherapist,
        AddTherapist,
        formErrors,
        therapistID,
    } = UseAddTherapistUseCase();

    const isFirstRender = useRef(true);
    const pendingTherapistRef = useRef<CreateTherapistEntity | null>(null);

    useEffect(() => {
        if (isFirstRender.current) {
            GetTherapists();
            isFirstRender.current = false;
        }
    }, [GetTherapists]);

    useEffect(() => {
        if (therapistID && pendingTherapistRef.current) {
            const submitted = pendingTherapistRef.current;
            AddTherapistInMemory(
                new Therapist({
                    Id: therapistID,
                    Email: submitted.Email,
                    FirstName: submitted.FirstName,
                    MiddleName: submitted.MiddleName,
                    LastName: submitted.LastName,
                    PhoneNumber: submitted.PhoneNumber,
                    Bio: submitted.Bio,
                    TimezoneID: submitted.TimezoneID,
                    Role: 1,
                })
            );
            pendingTherapistRef.current = null;
        }
    }, [therapistID, AddTherapistInMemory]);

    async function handleCreateTherapist(data: CreateTherapistEntity): Promise<void> {
        pendingTherapistRef.current = data;
        await AddTherapist(data);
    }

    const activeError = errorGettingTherapists ?? errorAddingTherapist;
    const translatedError = activeError
        ? t(`errors.therapists.${activeError}`, { defaultValue: "Ha ocurrido un error inesperado." })
        : null;

    return (
        <div className="container mt-4">
            <ErrorBox message={translatedError} />
            <CreateTherapistForm onSubmit={handleCreateTherapist} isSubmitting={LoadingAddTherapist} errors={formErrors} />
            <br />
            <TherapistList users={BackendTherapistList ?? []} onEdit={() => {}} onDelete={() => {}} isLoading={loadingTherapists} />
        </div>
    );
}
