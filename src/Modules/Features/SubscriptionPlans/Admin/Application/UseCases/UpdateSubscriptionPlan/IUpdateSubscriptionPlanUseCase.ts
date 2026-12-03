import { Result } from "neverthrow";
import { UpdateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/UpdateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

export interface IUpdateSubscriptionPlanUseCase {
    Execute(data: UpdateSubscriptionPlanEntity): Promise<Result<void, SubscriptionPlansErrors>>;
}
