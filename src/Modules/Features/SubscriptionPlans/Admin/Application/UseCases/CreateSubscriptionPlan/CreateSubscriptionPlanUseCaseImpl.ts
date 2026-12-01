import { Result, err } from "neverthrow";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import { ICreateSubscriptionPlanUseCase } from "@subscriptionPlans/Admin/Application/UseCases/CreateSubscriptionPlan/ICreateSubscriptionPlanUseCase";
import CreateSubscriptionPlanValidator from "@subscriptionPlans/Admin/Application/Validators/CreateSubscriptionPlanValidator";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import { ISubscriptionPlansRepository } from "@subscriptionPlans/Domain/Repositories/ISubscriptionPlansRepository";

export default class CreateSubscriptionPlanUseCaseImpl implements ICreateSubscriptionPlanUseCase {
    constructor(
        private readonly Repository: ISubscriptionPlansRepository,
        private readonly Validator: CreateSubscriptionPlanValidator
    ) {}

    public async Execute(data: CreateSubscriptionPlanEntity): Promise<Result<string, SubscriptionPlansErrors>> {
        const validationResult = this.Validator.validate(data);

        if (Object.keys(validationResult).length > 0) {
            throw new InvalidEntityError(validationResult);
        }

        const result = await this.Repository.CreateSubscriptionPlan(data);
        if (result.isErr()) {
            return err(result.error);
        }

        return result;
    }
}
