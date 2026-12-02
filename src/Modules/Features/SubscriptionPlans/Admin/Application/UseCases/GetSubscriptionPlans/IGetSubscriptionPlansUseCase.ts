import { Result } from "neverthrow";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

export interface IGetSubscriptionPlansUseCase {
    Execute(): Promise<Result<SubscriptionPlanEntity[], SubscriptionPlansErrors>>;
}
