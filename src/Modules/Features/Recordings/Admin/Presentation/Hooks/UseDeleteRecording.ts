import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import DeleteRecordingContext from "@recordings/Admin/Presentation/Context/DeleteRecordingContext";
import { RECORDINGS_QUERY_KEY } from "@recordings/Admin/Presentation/Hooks/UseGetRecordings";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

export default function UseDeleteRecording() {
    const UseCase = useContext(DeleteRecordingContext);
    const queryClient = useQueryClient();

    const mutation = GenericUseMutation<void, RecordingsErrors, string>(
        ["recordings", "delete"],
        (id) => UseCase.Execute(id),
        {
            fallbackError: RecordingsErrors.DELETE_FAILED,
            invalidateQueryKeys: [RECORDINGS_QUERY_KEY],
            onSuccess: (_data, id) => {
                queryClient.setQueryData<RecordingEntity[]>(RECORDINGS_QUERY_KEY, (prev) =>
                    (prev ?? []).filter((r) => r.Id !== id)
                );
            },
        },
    );

    const DeleteRecording = async (id: string): Promise<boolean> => {
        const result = await mutation.executeResult(id);
        return result.ok;
    };

    return { DeleteRecording, loading: mutation.loading, error: mutation.error };
}
