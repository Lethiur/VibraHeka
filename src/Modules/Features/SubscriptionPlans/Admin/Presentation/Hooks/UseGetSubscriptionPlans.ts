import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseQuery from "@core/Presentation/Hooks/GenericUseQuery";
import GetSubscriptionPlansContext from "@subscriptionPlans/Admin/Presentation/Context/GetSubscriptionPlansContext";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

export const SUBSCRIPTION_PLANS_QUERY_KEY = ["admin_subscription_plans"];

export default function UseGetSubscriptionPlans() {
    const UseCase = useContext(GetSubscriptionPlansContext);
    const queryClient = useQueryClient();

    const { data, isLoading, error } = GenericUseQuery<SubscriptionPlanEntity[], SubscriptionPlansErrors>(
        SUBSCRIPTION_PLANS_QUERY_KEY,
        () => UseCase.Execute(),
    );

    const refetch = () => queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_PLANS_QUERY_KEY });

    return {
        plans: data ?? [],
        loading: isLoading,
        error: error ?? null,
        refetch,
    };
}
