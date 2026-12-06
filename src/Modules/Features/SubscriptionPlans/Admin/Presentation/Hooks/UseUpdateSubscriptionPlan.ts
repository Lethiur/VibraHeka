import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { SELLABLE_ITEM_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetSellableItem";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import UpdateSubscriptionPlanContext from "@subscriptionPlans/Admin/Presentation/Context/UpdateSubscriptionPlanContext";
import { SUBSCRIPTION_PLANS_QUERY_KEY } from "@subscriptionPlans/Admin/Presentation/Hooks/UseGetSubscriptionPlans";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { UpdateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/UpdateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

export interface UpdateSubscriptionPlanResult {
    ok: boolean;
    error?: SubscriptionPlansErrors;
}

export default function UseUpdateSubscriptionPlan() {
    const UseCase = useContext(UpdateSubscriptionPlanContext);
    const queryClient = useQueryClient();

    const mutation = GenericUseMutation<void, SubscriptionPlansErrors, UpdateSubscriptionPlanEntity>(
        ["subscriptionPlans", "update"],
        (data) => UseCase.Execute(data),
        {
            fallbackError: SubscriptionPlansErrors.UPDATE_FAILED,
            invalidateQueryKeys: (variables) => [
                SUBSCRIPTION_PLANS_QUERY_KEY,
                SELLABLE_ITEM_QUERY_KEY(variables.SubscriptionPlanID),
            ],
            onSuccess: (_data, variables) => {
                const now = new Date().toISOString();
                queryClient.setQueryData<SubscriptionPlanEntity[]>(SUBSCRIPTION_PLANS_QUERY_KEY, (prev) =>
                    (prev ?? []).map((plan) =>
                        plan.SubscriptionPlanID === variables.SubscriptionPlanID
                            ? {
                                ...plan,
                                Name: variables.Name,
                                Description: variables.Description,
                                IncludesFullCatalog: variables.IncludesFullCatalog,
                                LastUpdatedAt: now,
                            }
                            : plan
                    )
                );
            },
        },
    );

    const UpdateSubscriptionPlan = (
        data: UpdateSubscriptionPlanEntity
    ): Promise<UpdateSubscriptionPlanResult> => mutation.executeResult(data);

    return {
        UpdateSubscriptionPlan,
        Reset: mutation.reset,
        loading: mutation.loading,
        error: mutation.error,
        validationErrors: mutation.validationErrors ?? {},
    };
}
