import { Result } from "neverthrow";
import { IGetEventsUseCase } from "@events/Admin/Application/UseCases/GetEvents/IGetEventsUseCase";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import { IEventsRepository } from "@events/Domain/Repositories/IEventsRepository";

export default class GetEventsUseCaseImpl implements IGetEventsUseCase {
    constructor(private readonly Repository: IEventsRepository) { }

    public async Execute(fromDate: string, toDate: string): Promise<Result<EventEntity[], EventsErrors>> {
        return this.Repository.GetEvents(fromDate, toDate);
    }
}
