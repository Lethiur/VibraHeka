import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { SELLABLE_ITEM_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetSellableItem";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import UpdateRecordingContext from "@recordings/Admin/Presentation/Context/UpdateRecordingContext";
import { RECORDINGS_QUERY_KEY } from "@recordings/Admin/Presentation/Hooks/UseGetRecordings";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { UpdateRecordingEntity } from "@recordings/Domain/Entities/UpdateRecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

export interface UpdateRecordingResult {
    ok: boolean;
    error?: RecordingsErrors;
}

export default function UseUpdateRecording() {
    const UseCase = useContext(UpdateRecordingContext);
    const queryClient = useQueryClient();

    const mutation = GenericUseMutation<void, RecordingsErrors, UpdateRecordingEntity>(
        ["recordings", "update"],
        (data) => UseCase.Execute(data),
        {
            fallbackError: RecordingsErrors.UPDATE_FAILED,
            invalidateQueryKeys: (variables) => [
                RECORDINGS_QUERY_KEY,
                SELLABLE_ITEM_QUERY_KEY(variables.Id),
            ],
            onSuccess: (_data, variables) => {
                queryClient.setQueryData<RecordingEntity[]>(RECORDINGS_QUERY_KEY, (prev) =>
                    (prev ?? []).map((recording) =>
                        recording.Id === variables.Id
                            ? {
                                ...recording,
                                Name: variables.Name,
                                Description: variables.Description,
                                Type: variables.Type,
                                Tier: variables.Tier,
                            }
                            : recording
                    )
                );
            },
        },
    );

    const UpdateRecording = (data: UpdateRecordingEntity): Promise<UpdateRecordingResult> =>
        mutation.executeResult(data);

    return {
        UpdateRecording,
        Reset: mutation.reset,
        loading: mutation.loading,
        error: mutation.error,
        validationErrors: mutation.validationErrors ?? {},
    };
}
