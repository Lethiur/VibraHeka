import { Result } from "neverthrow";
import { CreateEventEntity } from "@events/Domain/Entities/CreateEventEntity";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { UpdateEventEntity } from "@events/Domain/Entities/UpdateEventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

export interface IEventsRepository {
    GetEvents(fromDate: string, toDate: string): Promise<Result<EventEntity[], EventsErrors>>;
    CreateEvent(data: CreateEventEntity): Promise<Result<string, EventsErrors>>;
    UpdateEvent(data: UpdateEventEntity): Promise<Result<void, EventsErrors>>;
    DeleteEvent(id: string): Promise<Result<void, EventsErrors>>;
    DeactivateEvent(id: string): Promise<Result<void, EventsErrors>>;
    ActivateEvent(id: string): Promise<Result<void, EventsErrors>>;
}
