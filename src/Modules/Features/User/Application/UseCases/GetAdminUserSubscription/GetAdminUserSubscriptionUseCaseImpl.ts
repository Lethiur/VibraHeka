import { ok, Result } from "neverthrow";
import { AdminUserSubscription } from "@users/Domain/Entities/AdminUserSubscription";
import IAdminUserSubscriptionRepository from "@users/Domain/Repositories/IAdminUserSubscriptionRepository";
import IGetAdminUserSubscriptionUseCase from "@users/Application/UseCases/GetAdminUserSubscription/IGetAdminUserSubscriptionUseCase";

export default class GetAdminUserSubscriptionUseCaseImpl implements IGetAdminUserSubscriptionUseCase {
    constructor(private readonly repository: IAdminUserSubscriptionRepository) {}

    public async Execute(userId: string): Promise<Result<AdminUserSubscription | null, string>> {
        const result = await this.repository.GetUserSubscription(userId);
        if (result.isErr() && result.error === "NOT_FOUND") return ok(null);
        return result;
    }
}
