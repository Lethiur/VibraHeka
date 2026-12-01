import { Result } from "neverthrow";
import { CreateEventEntity } from "@events/Domain/Entities/CreateEventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

export interface ICreateEventUseCase {
    Execute(data: CreateEventEntity): Promise<Result<string, EventsErrors>>;
}
