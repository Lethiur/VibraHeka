import { Result } from "neverthrow";
import { IToggleEventStatusUseCase } from "@events/Admin/Application/UseCases/ToggleEventStatus/IToggleEventStatusUseCase";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import { IEventsRepository } from "@events/Domain/Repositories/IEventsRepository";

export default class ToggleEventStatusUseCaseImpl implements IToggleEventStatusUseCase {
    constructor(private readonly Repository: IEventsRepository) { }

    public async Execute(id: string, activate: boolean): Promise<Result<void, EventsErrors>> {
        if (activate) {
            return this.Repository.ActivateEvent(id);
        }
        return this.Repository.DeactivateEvent(id);
    }
}
