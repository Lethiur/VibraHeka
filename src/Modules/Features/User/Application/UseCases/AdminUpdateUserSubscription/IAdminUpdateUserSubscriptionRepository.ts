import { Result } from "neverthrow";
import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";

export default interface IAdminUpdateUserSubscriptionRepository {
    UpdateUserSubscription(
        data: AdminUpdateUserSubscriptionEntity
    ): Promise<Result<void, string>>;
}
