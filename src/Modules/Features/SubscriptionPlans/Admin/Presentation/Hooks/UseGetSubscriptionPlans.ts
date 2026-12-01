import { useContext } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import GetSubscriptionPlansContext from "@subscriptionPlans/Admin/Presentation/Context/GetSubscriptionPlansContext";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

export const SUBSCRIPTION_PLANS_QUERY_KEY = ["admin_subscription_plans"];

export default function UseGetSubscriptionPlans() {
    const UseCase = useContext(GetSubscriptionPlansContext);
    const queryClient = useQueryClient();

    const { data, isLoading, error } = useQuery<SubscriptionPlanEntity[], SubscriptionPlansErrors>({
        queryKey: SUBSCRIPTION_PLANS_QUERY_KEY,
        queryFn: async () => {
            const result = await UseCase.Execute();
            if (result.isErr()) throw result.error;
            return result.value;
        },
    });

    const refetch = () => queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_PLANS_QUERY_KEY });

    return {
        plans: data ?? [],
        loading: isLoading,
        error: error as SubscriptionPlansErrors | null,
        refetch,
    };
}
