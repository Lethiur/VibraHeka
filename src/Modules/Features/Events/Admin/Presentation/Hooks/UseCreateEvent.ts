import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import CreateEventContext from "@events/Admin/Presentation/Context/CreateEventContext";
import { EVENTS_QUERY_KEY } from "@events/Admin/Presentation/Hooks/UseGetEvents";
import { CreateEventEntity } from "@events/Domain/Entities/CreateEventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

export default function UseCreateEvent() {
    const UseCase = useContext(CreateEventContext);

    const mutation = GenericUseMutation<string, EventsErrors, CreateEventEntity>(
        ["events", "create"],
        (data) => UseCase.Execute(data),
        {
            fallbackError: EventsErrors.GENERAL_ERROR,
            invalidateQueryKeys: [EVENTS_QUERY_KEY],
        },
    );

    const CreateEvent = async (data: CreateEventEntity): Promise<void> => {
        await mutation.executeResult(data);
    };

    return {
        CreateEvent,
        createdId: mutation.data ?? null,
        loading: mutation.loading,
        error: mutation.error,
        validationErrors: mutation.validationErrors ?? {},
        reset: mutation.reset,
    };
}
