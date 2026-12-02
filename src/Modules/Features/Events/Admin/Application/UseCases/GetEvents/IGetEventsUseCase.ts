import { Result } from "neverthrow";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

export interface IGetEventsUseCase {
    Execute(fromDate: string, toDate: string): Promise<Result<EventEntity[], EventsErrors>>;
}
