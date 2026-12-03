import { Result } from "neverthrow";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import { IUpdateSubscriptionPlanUseCase } from "@subscriptionPlans/Admin/Application/UseCases/UpdateSubscriptionPlan/IUpdateSubscriptionPlanUseCase";
import UpdateSubscriptionPlanValidator from "@subscriptionPlans/Admin/Application/Validators/UpdateSubscriptionPlanValidator";
import { UpdateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/UpdateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import { ISubscriptionPlansRepository } from "@subscriptionPlans/Domain/Repositories/ISubscriptionPlansRepository";

export default class UpdateSubscriptionPlanUseCaseImpl implements IUpdateSubscriptionPlanUseCase {
    constructor(
        private readonly Repository: ISubscriptionPlansRepository,
        private readonly Validator: UpdateSubscriptionPlanValidator
    ) {}

    public async Execute(data: UpdateSubscriptionPlanEntity): Promise<Result<void, SubscriptionPlansErrors>> {
        const validationResult = this.Validator.validate(data);

        if (Object.keys(validationResult).length > 0) {
            throw new InvalidEntityError(validationResult);
        }

        return this.Repository.UpdateSubscriptionPlan(data);
    }
}
