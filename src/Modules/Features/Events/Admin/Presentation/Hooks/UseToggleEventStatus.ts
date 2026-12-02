import { useContext, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import ToggleEventStatusContext from "@events/Admin/Presentation/Context/ToggleEventStatusContext";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { EVENTS_QUERY_KEY } from "@events/Admin/Presentation/Hooks/UseGetEvents";

export default function UseToggleEventStatus() {
    const UseCase = useContext(ToggleEventStatusContext);
    const queryClient = useQueryClient();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<EventsErrors | null>(null);

    const ToggleStatus = async (id: string, activate: boolean): Promise<boolean> => {
        setLoading(true);
        setError(null);

        try {
            const result = await UseCase.Execute(id, activate);
            if (result.isOk()) {
                queryClient.setQueryData<EventEntity[]>(EVENTS_QUERY_KEY, (prev) =>
                    (prev ?? []).map((e) => (e.EventID === id ? { ...e, IsActive: activate } : e))
                );
                return true;
            }
            setError(result.error);
            return false;
        } catch {
            setError(EventsErrors.TOGGLE_STATUS_FAILED);
            return false;
        } finally {
            setLoading(false);
        }
    };

    return { ToggleStatus, loading, error };
}
