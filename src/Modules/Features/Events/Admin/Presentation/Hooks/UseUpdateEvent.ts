import { useCallback, useContext, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ValidationErrors } from "fluentvalidation-ts";
import { SELLABLE_ITEM_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetSellableItem";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import UpdateEventContext from "@events/Admin/Presentation/Context/UpdateEventContext";
import { EVENTS_QUERY_KEY } from "@events/Admin/Presentation/Hooks/UseGetEvents";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { UpdateEventEntity } from "@events/Domain/Entities/UpdateEventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

export interface UpdateEventResult {
    ok: boolean;
    error?: EventsErrors;
}

export default function UseUpdateEvent() {
    const UseCase = useContext(UpdateEventContext);
    const queryClient = useQueryClient();

    const [error, setError] = useState<EventsErrors | null>(null);
    const [validationErrors, setValidationErrors] = useState<ValidationErrors<UpdateEventEntity>>({});

    const mutation = useMutation<void, EventsErrors | InvalidEntityError<UpdateEventEntity>, UpdateEventEntity>({
        mutationFn: async (data: UpdateEventEntity) => {
            const result = await UseCase.Execute(data);
            if (result.isErr()) {
                throw result.error;
            }
        },
        onSuccess: async (_data, variables) => {
            queryClient.setQueryData<EventEntity[]>(EVENTS_QUERY_KEY, (prev) =>
                (prev ?? []).map((event) =>
                    event.EventID === variables.EventID
                        ? {
                            ...event,
                            EventName: variables.EventName,
                            EventDescription: variables.EventDescription,
                            EventDateUtc: variables.EventDate,
                            Duration: variables.Duration,
                            EventTimezone: variables.EventTimezone,
                        }
                        : event
                )
            );
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: EVENTS_QUERY_KEY }),
                queryClient.invalidateQueries({ queryKey: SELLABLE_ITEM_QUERY_KEY(variables.EventID) }),
            ]);
        },
    });

    const Reset = useCallback((): void => {
        setError(null);
        setValidationErrors({});
        mutation.reset();
    }, [mutation]);

    const UpdateEvent = async (data: UpdateEventEntity): Promise<UpdateEventResult> => {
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
                setValidationErrors(e.fieldErrors as ValidationErrors<UpdateEventEntity>);
                return { ok: false };
            }
            const domainError =
                typeof e === "string" && Object.values(EventsErrors).includes(e as EventsErrors)
                    ? (e as EventsErrors)
                    : EventsErrors.UPDATE_FAILED;
            setError(domainError);
            return { ok: false, error: domainError };
        }
    };

    return {
        UpdateEvent,
        Reset,
        loading: mutation.isPending,
        error,
        validationErrors,
    };
}
