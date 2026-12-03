import { useCallback, useContext, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ValidationErrors } from "fluentvalidation-ts";
import { SELLABLE_ITEM_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetSellableItem";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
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

    const [error, setError] = useState<RecordingsErrors | null>(null);
    const [validationErrors, setValidationErrors] = useState<ValidationErrors<UpdateRecordingEntity>>({});

    const mutation = useMutation<void, RecordingsErrors | InvalidEntityError<UpdateRecordingEntity>, UpdateRecordingEntity>({
        mutationFn: async (data: UpdateRecordingEntity) => {
            const result = await UseCase.Execute(data);
            if (result.isErr()) {
                throw result.error;
            }
        },
        onSuccess: async (_data, variables) => {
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
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: RECORDINGS_QUERY_KEY }),
                queryClient.invalidateQueries({ queryKey: SELLABLE_ITEM_QUERY_KEY(variables.Id) }),
            ]);
        },
    });

    const Reset = useCallback((): void => {
        setError(null);
        setValidationErrors({});
        mutation.reset();
    }, [mutation]);

    const UpdateRecording = async (data: UpdateRecordingEntity): Promise<UpdateRecordingResult> => {
        if (mutation.isPending) {
            return { ok: false };
        }

        setError(null);
        setValidationErrors({});

        try {
            await mutation.mutateAsync(data);
            return { ok: true };
        } catch (e: unknown) {
            if (e instanceof InvalidEntityError) {
                setValidationErrors(e.fieldErrors as ValidationErrors<UpdateRecordingEntity>);
                return { ok: false };
            }
            const domainError =
                typeof e === "string" && Object.values(RecordingsErrors).includes(e as RecordingsErrors)
                    ? (e as RecordingsErrors)
                    : RecordingsErrors.UPDATE_FAILED;
            setError(domainError);
            return { ok: false, error: domainError };
        }
    };

    return {
        UpdateRecording,
        Reset,
        loading: mutation.isPending,
        error,
        validationErrors,
    };
}
