import { Result } from "neverthrow";
import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";
import { AdminUpdateUserSubscriptionErrors } from "@users/Application/Errors/AdminUpdateUserSubscriptionErrors";

export interface AdminUpdateUserSubscriptionError {
    type:
        | AdminUpdateUserSubscriptionErrors.NOT_FOUND
        | AdminUpdateUserSubscriptionErrors.NOT_AUTHORIZED
        | AdminUpdateUserSubscriptionErrors.UNAUTHORIZED
        | AdminUpdateUserSubscriptionErrors.INVALID_UPDATE
        | AdminUpdateUserSubscriptionErrors.NETWORK_ERROR
        | AdminUpdateUserSubscriptionErrors.BACKEND_ERROR;
    code: string;
}

export default interface IAdminUpdateUserSubscriptionUseCase {
    Execute(
        data: AdminUpdateUserSubscriptionEntity
    ): Promise<Result<void, AdminUpdateUserSubscriptionError>>;
}
