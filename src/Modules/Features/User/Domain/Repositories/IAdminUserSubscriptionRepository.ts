import { Result } from "neverthrow";
import { AdminUserSubscription } from "@users/Domain/Entities/AdminUserSubscription";

export default interface IAdminUserSubscriptionRepository {
    GetUserSubscription(userId: string): Promise<Result<AdminUserSubscription | null, string>>;
}
