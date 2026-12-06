import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import ToggleSubscriptionPlanStatusContext from "@subscriptionPlans/Admin/Presentation/Context/ToggleSubscriptionPlanStatusContext";
import { SUBSCRIPTION_PLANS_QUERY_KEY } from "@subscriptionPlans/Admin/Presentation/Hooks/UseGetSubscriptionPlans";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

interface ToggleSubscriptionPlanStatusVariables {
    id: string;
    activate: boolean;
}

export default function UseToggleSubscriptionPlanStatus() {
    const UseCase = useContext(ToggleSubscriptionPlanStatusContext);
    const queryClient = useQueryClient();

    const mutation = GenericUseMutation<
        void,
        SubscriptionPlansErrors,
        ToggleSubscriptionPlanStatusVariables
    >(
        ["subscriptionPlans", "toggleStatus"],
        ({ id, activate }) => UseCase.Execute(id, activate),
        {
            fallbackError: SubscriptionPlansErrors.TOGGLE_STATUS_FAILED,
            invalidateQueryKeys: [SUBSCRIPTION_PLANS_QUERY_KEY],
            onSuccess: (_data, { id, activate }) => {
                queryClient.setQueryData<SubscriptionPlanEntity[]>(SUBSCRIPTION_PLANS_QUERY_KEY, (prev) =>
                    (prev ?? []).map((p) => (p.SubscriptionPlanID === id ? { ...p, IsActive: activate } : p))
                );
            },
        },
    );

    const ToggleStatus = (
        id: string,
        activate: boolean
    ): Promise<{ ok: boolean; error?: SubscriptionPlansErrors }> =>
        mutation.executeResult({ id, activate });

    return { ToggleStatus, loading: mutation.loading, error: mutation.error };
}
