import { Result } from "neverthrow";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import { IUpdateRecordingUseCase } from "@recordings/Admin/Application/UseCases/UpdateRecording/IUpdateRecordingUseCase";
import UpdateRecordingValidator from "@recordings/Admin/Application/Validators/UpdateRecordingValidator";
import { UpdateRecordingEntity } from "@recordings/Domain/Entities/UpdateRecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";
import { IRecordingsRepository } from "@recordings/Domain/Repositories/IRecordingsRepository";

export default class UpdateRecordingUseCaseImpl implements IUpdateRecordingUseCase {
    constructor(
        private readonly Repository: IRecordingsRepository,
        private readonly Validator: UpdateRecordingValidator,
    ) {}

    public async Execute(data: UpdateRecordingEntity): Promise<Result<void, RecordingsErrors>> {
        const validationResult = this.Validator.validate(data);

        if (Object.keys(validationResult).length > 0) {
            throw new InvalidEntityError(validationResult);
        }

        return this.Repository.UpdateRecording(data);
    }
}
