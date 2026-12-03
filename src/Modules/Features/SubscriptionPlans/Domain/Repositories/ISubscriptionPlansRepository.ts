import { Result } from "neverthrow";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { UpdateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/UpdateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

export interface ISubscriptionPlansRepository {
    GetSubscriptionPlans(): Promise<Result<SubscriptionPlanEntity[], SubscriptionPlansErrors>>;
    CreateSubscriptionPlan(data: CreateSubscriptionPlanEntity): Promise<Result<string, SubscriptionPlansErrors>>;
    UpdateSubscriptionPlan(data: UpdateSubscriptionPlanEntity): Promise<Result<void, SubscriptionPlansErrors>>;
    ToggleSubscriptionPlanStatus(id: string, activate: boolean): Promise<Result<void, SubscriptionPlansErrors>>;
}
