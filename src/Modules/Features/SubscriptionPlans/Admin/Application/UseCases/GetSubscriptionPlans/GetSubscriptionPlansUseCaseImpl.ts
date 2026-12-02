import { Result } from "neverthrow";
import { IGetSubscriptionPlansUseCase } from "@subscriptionPlans/Admin/Application/UseCases/GetSubscriptionPlans/IGetSubscriptionPlansUseCase";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import { ISubscriptionPlansRepository } from "@subscriptionPlans/Domain/Repositories/ISubscriptionPlansRepository";

export default class GetSubscriptionPlansUseCaseImpl implements IGetSubscriptionPlansUseCase {
    constructor(private readonly Repository: ISubscriptionPlansRepository) {}

    public async Execute(): Promise<Result<SubscriptionPlanEntity[], SubscriptionPlansErrors>> {
        return this.Repository.GetSubscriptionPlans();
    }
}
