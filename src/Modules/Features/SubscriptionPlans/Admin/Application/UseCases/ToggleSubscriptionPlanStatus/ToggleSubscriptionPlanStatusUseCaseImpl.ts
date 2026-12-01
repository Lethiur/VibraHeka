import { Result } from "neverthrow";
import { IToggleSubscriptionPlanStatusUseCase } from "@subscriptionPlans/Admin/Application/UseCases/ToggleSubscriptionPlanStatus/IToggleSubscriptionPlanStatusUseCase";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import { ISubscriptionPlansRepository } from "@subscriptionPlans/Domain/Repositories/ISubscriptionPlansRepository";

export default class ToggleSubscriptionPlanStatusUseCaseImpl implements IToggleSubscriptionPlanStatusUseCase {
    constructor(private readonly Repository: ISubscriptionPlansRepository) {}

    public async Execute(id: string, activate: boolean): Promise<Result<void, SubscriptionPlansErrors>> {
        return this.Repository.ToggleSubscriptionPlanStatus(id, activate);
    }
}
