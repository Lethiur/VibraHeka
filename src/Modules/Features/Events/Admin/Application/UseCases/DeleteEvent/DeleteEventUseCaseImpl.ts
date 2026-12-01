import { Result } from "neverthrow";
import { IDeleteEventUseCase } from "@events/Admin/Application/UseCases/DeleteEvent/IDeleteEventUseCase";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import { IEventsRepository } from "@events/Domain/Repositories/IEventsRepository";

export default class DeleteEventUseCaseImpl implements IDeleteEventUseCase {
    constructor(private readonly Repository: IEventsRepository) { }

    public async Execute(id: string): Promise<Result<void, EventsErrors>> {
        return this.Repository.DeleteEvent(id);
    }
}
