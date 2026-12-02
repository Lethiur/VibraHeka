import { Result } from "neverthrow";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

export interface IToggleSubscriptionPlanStatusUseCase {
    Execute(id: string, activate: boolean): Promise<Result<void, SubscriptionPlansErrors>>;
}
