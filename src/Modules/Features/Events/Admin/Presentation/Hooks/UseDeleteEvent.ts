import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import DeleteEventContext from "@events/Admin/Presentation/Context/DeleteEventContext";
import { EVENTS_QUERY_KEY } from "@events/Admin/Presentation/Hooks/UseGetEvents";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

export default function UseDeleteEvent() {
    const UseCase = useContext(DeleteEventContext);
    const queryClient = useQueryClient();

    const mutation = GenericUseMutation<void, EventsErrors, string>(
        ["events", "delete"],
        (id) => UseCase.Execute(id),
        {
            fallbackError: EventsErrors.DELETE_FAILED,
            invalidateQueryKeys: [EVENTS_QUERY_KEY],
            onSuccess: (_data, id) => {
                queryClient.setQueryData<EventEntity[]>(EVENTS_QUERY_KEY, (prev) =>
                    (prev ?? []).filter((e) => e.EventID !== id)
                );
            },
        },
    );

    const DeleteEvent = async (id: string): Promise<boolean> => {
        const result = await mutation.executeResult(id);
        return result.ok;
    };

    return { DeleteEvent, loading: mutation.loading, error: mutation.error };
}
