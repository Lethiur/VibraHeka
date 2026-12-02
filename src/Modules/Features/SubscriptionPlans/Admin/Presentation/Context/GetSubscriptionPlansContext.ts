import { createContext } from "react";
import { IGetSubscriptionPlansUseCase } from "@subscriptionPlans/Admin/Application/UseCases/GetSubscriptionPlans/IGetSubscriptionPlansUseCase";
import { getSubscriptionPlansUseCase } from "@subscriptionPlans/Admin/Composition/SubscriptionPlansComposition";

const GetSubscriptionPlansContext = createContext<IGetSubscriptionPlansUseCase>(getSubscriptionPlansUseCase);
export default GetSubscriptionPlansContext;
