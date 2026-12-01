import { createContext } from "react";
import { IToggleSubscriptionPlanStatusUseCase } from "@subscriptionPlans/Admin/Application/UseCases/ToggleSubscriptionPlanStatus/IToggleSubscriptionPlanStatusUseCase";
import { toggleSubscriptionPlanStatusUseCase } from "@subscriptionPlans/Admin/Composition/SubscriptionPlansComposition";

const ToggleSubscriptionPlanStatusContext = createContext<IToggleSubscriptionPlanStatusUseCase>(toggleSubscriptionPlanStatusUseCase);
export default ToggleSubscriptionPlanStatusContext;
