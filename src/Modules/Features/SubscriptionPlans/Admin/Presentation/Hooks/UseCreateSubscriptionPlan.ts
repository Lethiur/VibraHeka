import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import CreateSubscriptionPlanContext from "@subscriptionPlans/Admin/Presentation/Context/CreateSubscriptionPlanContext";
import { SUBSCRIPTION_PLANS_QUERY_KEY } from "@subscriptionPlans/Admin/Presentation/Hooks/UseGetSubscriptionPlans";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

export default function UseCreateSubscriptionPlan() {
    const UseCase = useContext(CreateSubscriptionPlanContext);

    const mutation = GenericUseMutation<string, SubscriptionPlansErrors, CreateSubscriptionPlanEntity>(
        ["subscriptionPlans", "create"],
        (data) => UseCase.Execute(data),
        {
            fallbackError: SubscriptionPlansErrors.GENERAL_ERROR,
            invalidateQueryKeys: [SUBSCRIPTION_PLANS_QUERY_KEY],
        },
    );

    const CreateSubscriptionPlan = async (data: CreateSubscriptionPlanEntity): Promise<void> => {
        await mutation.executeResult(data);
    };

    return {
        CreateSubscriptionPlan,
        createdId: mutation.data ?? null,
        loading: mutation.loading,
        error: mutation.error,
        validationErrors: mutation.validationErrors ?? {},
        reset: mutation.reset,
    };
}
