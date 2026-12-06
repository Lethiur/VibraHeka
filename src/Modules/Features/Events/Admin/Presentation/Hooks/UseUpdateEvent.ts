import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { SELLABLE_ITEM_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetSellableItem";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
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

    const mutation = GenericUseMutation<void, EventsErrors, UpdateEventEntity>(
        ["events", "update"],
        (data) => UseCase.Execute(data),
        {
            fallbackError: EventsErrors.UPDATE_FAILED,
            invalidateQueryKeys: (variables) => [
                EVENTS_QUERY_KEY,
                SELLABLE_ITEM_QUERY_KEY(variables.EventID),
            ],
            onSuccess: (_data, variables) => {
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
            },
        },
    );

    const UpdateEvent = (data: UpdateEventEntity): Promise<UpdateEventResult> =>
        mutation.executeResult(data);

    return {
        UpdateEvent,
        Reset: mutation.reset,
        loading: mutation.loading,
        error: mutation.error,
        validationErrors: mutation.validationErrors ?? {},
    };
}
