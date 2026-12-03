import { createContext } from "react";
import { IUpdateSubscriptionPlanUseCase } from "@subscriptionPlans/Admin/Application/UseCases/UpdateSubscriptionPlan/IUpdateSubscriptionPlanUseCase";
import { updateSubscriptionPlanUseCase } from "@subscriptionPlans/Admin/Composition/SubscriptionPlansComposition";

const UpdateSubscriptionPlanContext = createContext<IUpdateSubscriptionPlanUseCase>(updateSubscriptionPlanUseCase);

export default UpdateSubscriptionPlanContext;
