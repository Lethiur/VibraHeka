import { Result } from "neverthrow";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

export interface ICreateSubscriptionPlanUseCase {
    Execute(data: CreateSubscriptionPlanEntity): Promise<Result<string, SubscriptionPlansErrors>>;
}
