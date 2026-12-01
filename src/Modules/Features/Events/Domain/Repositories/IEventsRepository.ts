import { Result } from "neverthrow";
import { CreateEventEntity } from "@events/Domain/Entities/CreateEventEntity";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

export interface IEventsRepository {
    GetEvents(fromDate: string, toDate: string): Promise<Result<EventEntity[], EventsErrors>>;
    CreateEvent(data: CreateEventEntity): Promise<Result<string, EventsErrors>>;
    DeleteEvent(id: string): Promise<Result<void, EventsErrors>>;
    DeactivateEvent(id: string): Promise<Result<void, EventsErrors>>;
    ActivateEvent(id: string): Promise<Result<void, EventsErrors>>;
}
