import { err, ok, Result } from "neverthrow";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";
import { AdminUpdateUserSubscriptionErrors } from "@users/Application/Errors/AdminUpdateUserSubscriptionErrors";
import AdminUpdateUserSubscriptionValidator from "@users/Application/Validators/AdminUpdateUserSubscriptionValidator";
import IAdminUpdateUserSubscriptionRepository from "@users/Application/UseCases/AdminUpdateUserSubscription/IAdminUpdateUserSubscriptionRepository";
import IAdminUpdateUserSubscriptionUseCase, {
    AdminUpdateUserSubscriptionError,
} from "@users/Application/UseCases/AdminUpdateUserSubscription/IAdminUpdateUserSubscriptionUseCase";

export default class AdminUpdateUserSubscriptionUseCaseImpl implements IAdminUpdateUserSubscriptionUseCase {
    constructor(
        private readonly Repository: IAdminUpdateUserSubscriptionRepository,
        private readonly Validator: AdminUpdateUserSubscriptionValidator
    ) {}

    public async Execute(
        data: AdminUpdateUserSubscriptionEntity
    ): Promise<Result<void, AdminUpdateUserSubscriptionError>> {
        const validationResult = this.Validator.validate(data);
        if (Object.keys(validationResult).length > 0) {
            throw new InvalidEntityError(validationResult);
        }

        const result = await this.Repository.UpdateUserSubscription(data);
        if (result.isErr()) {
            const code = result.error;
            if (code === "NOT_FOUND" || code === "S-000") {
                return err({ type: AdminUpdateUserSubscriptionErrors.NOT_FOUND, code });
            }
            if (code === "US-013") {
                return err({ type: AdminUpdateUserSubscriptionErrors.NOT_AUTHORIZED, code });
            }
            if (code === "UNAUTHORIZED") {
                return err({ type: AdminUpdateUserSubscriptionErrors.UNAUTHORIZED, code });
            }
            if (code === "S-004") {
                return err({ type: AdminUpdateUserSubscriptionErrors.INVALID_UPDATE, code });
            }
            if (code === "NETWORK_ERROR") {
                return err({ type: AdminUpdateUserSubscriptionErrors.NETWORK_ERROR, code });
            }
            return err({ type: AdminUpdateUserSubscriptionErrors.BACKEND_ERROR, code });
        }

        return ok(undefined);
    }
}
