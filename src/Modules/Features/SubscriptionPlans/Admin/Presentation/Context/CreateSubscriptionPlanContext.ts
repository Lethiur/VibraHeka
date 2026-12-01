import { createContext } from "react";
import { ICreateSubscriptionPlanUseCase } from "@subscriptionPlans/Admin/Application/UseCases/CreateSubscriptionPlan/ICreateSubscriptionPlanUseCase";
import { createSubscriptionPlanUseCase } from "@subscriptionPlans/Admin/Composition/SubscriptionPlansComposition";

const CreateSubscriptionPlanContext = createContext<ICreateSubscriptionPlanUseCase>(createSubscriptionPlanUseCase);
export default CreateSubscriptionPlanContext;
