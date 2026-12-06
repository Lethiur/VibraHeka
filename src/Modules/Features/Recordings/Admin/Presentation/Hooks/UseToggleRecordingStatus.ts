import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import ToggleRecordingStatusContext from "@recordings/Admin/Presentation/Context/ToggleRecordingStatusContext";
import { RECORDINGS_QUERY_KEY } from "@recordings/Admin/Presentation/Hooks/UseGetRecordings";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

interface ToggleRecordingStatusVariables {
    id: string;
    activate: boolean;
}

export default function UseToggleRecordingStatus() {
    const UseCase = useContext(ToggleRecordingStatusContext);
    const queryClient = useQueryClient();

    const mutation = GenericUseMutation<void, RecordingsErrors, ToggleRecordingStatusVariables>(
        ["recordings", "toggleStatus"],
        ({ id, activate }) => UseCase.Execute(id, activate),
        {
            fallbackError: RecordingsErrors.TOGGLE_STATUS_FAILED,
            invalidateQueryKeys: [RECORDINGS_QUERY_KEY],
            onSuccess: (_data, { id, activate }) => {
                queryClient.setQueryData<RecordingEntity[]>(RECORDINGS_QUERY_KEY, (prev) =>
                    (prev ?? []).map((r) => (r.Id === id ? { ...r, IsActive: activate } : r))
                );
            },
        },
    );

    const ToggleStatus = async (id: string, activate: boolean): Promise<boolean> => {
        const result = await mutation.executeResult({ id, activate });
        return result.ok;
    };

    return { ToggleStatus, loading: mutation.loading, error: mutation.error };
}
