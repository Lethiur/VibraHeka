import { Result } from "neverthrow";
import { UpdateEventEntity } from "@events/Domain/Entities/UpdateEventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

export interface IUpdateEventUseCase {
    Execute(data: UpdateEventEntity): Promise<Result<void, EventsErrors>>;
}
