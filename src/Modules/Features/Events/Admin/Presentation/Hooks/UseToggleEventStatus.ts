import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import ToggleEventStatusContext from "@events/Admin/Presentation/Context/ToggleEventStatusContext";
import { EVENTS_QUERY_KEY } from "@events/Admin/Presentation/Hooks/UseGetEvents";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

interface ToggleEventStatusVariables {
    id: string;
    activate: boolean;
}

export default function UseToggleEventStatus() {
    const UseCase = useContext(ToggleEventStatusContext);
    const queryClient = useQueryClient();

    const mutation = GenericUseMutation<void, EventsErrors, ToggleEventStatusVariables>(
        ["events", "toggleStatus"],
        ({ id, activate }) => UseCase.Execute(id, activate),
        {
            fallbackError: EventsErrors.TOGGLE_STATUS_FAILED,
            invalidateQueryKeys: [EVENTS_QUERY_KEY],
            onSuccess: (_data, { id, activate }) => {
                queryClient.setQueryData<EventEntity[]>(EVENTS_QUERY_KEY, (prev) =>
                    (prev ?? []).map((e) => (e.EventID === id ? { ...e, IsActive: activate } : e))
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
