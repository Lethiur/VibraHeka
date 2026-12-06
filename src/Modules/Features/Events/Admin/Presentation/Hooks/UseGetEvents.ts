import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseQuery from "@core/Presentation/Hooks/GenericUseQuery";
import GetEventsContext from "@events/Admin/Presentation/Context/GetEventsContext";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

export const EVENTS_QUERY_KEY = ["admin_events"];

function getDefaultFromDate(): string {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return d.toISOString();
}

function getDefaultToDate(): string {
    const d = new Date();
    d.setDate(d.getDate() + 365);
    return d.toISOString();
}

export default function UseGetEvents() {
    const UseCase = useContext(GetEventsContext);
    const queryClient = useQueryClient();

    const { data, isLoading, error } = GenericUseQuery<EventEntity[], EventsErrors>(
        EVENTS_QUERY_KEY,
        () => UseCase.Execute(getDefaultFromDate(), getDefaultToDate()),
    );

    const refetch = () => queryClient.invalidateQueries({ queryKey: EVENTS_QUERY_KEY });

    return {
        events: data ?? [],
        loading: isLoading,
        error: error ?? null,
        refetch,
    };
}
