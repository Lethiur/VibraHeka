import { Result } from "neverthrow";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import { IUpdateEventUseCase } from "@events/Admin/Application/UseCases/UpdateEvent/IUpdateEventUseCase";
import UpdateEventValidator from "@events/Admin/Application/Validators/UpdateEventValidator";
import { UpdateEventEntity } from "@events/Domain/Entities/UpdateEventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import { IEventsRepository } from "@events/Domain/Repositories/IEventsRepository";

export default class UpdateEventUseCaseImpl implements IUpdateEventUseCase {
    constructor(
        private readonly Repository: IEventsRepository,
        private readonly Validator: UpdateEventValidator,
    ) {}

    public async Execute(data: UpdateEventEntity): Promise<Result<void, EventsErrors>> {
        const validationResult = this.Validator.validate(data);

        if (Object.keys(validationResult).length > 0) {
            throw new InvalidEntityError(validationResult);
        }

        return this.Repository.UpdateEvent(data);
    }
}
