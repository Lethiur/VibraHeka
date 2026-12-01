import { useContext, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import ToggleSubscriptionPlanStatusContext from "@subscriptionPlans/Admin/Presentation/Context/ToggleSubscriptionPlanStatusContext";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import { SUBSCRIPTION_PLANS_QUERY_KEY } from "@subscriptionPlans/Admin/Presentation/Hooks/UseGetSubscriptionPlans";

export default function UseToggleSubscriptionPlanStatus() {
    const UseCase = useContext(ToggleSubscriptionPlanStatusContext);
    const queryClient = useQueryClient();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<SubscriptionPlansErrors | null>(null);

    const ToggleStatus = async (id: string, activate: boolean): Promise<boolean> => {
        setLoading(true);
        setError(null);

        try {
            const result = await UseCase.Execute(id, activate);
            if (result.isOk()) {
                await queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_PLANS_QUERY_KEY });
                return true;
            }
            setError(result.error);
            return false;
        } catch {
            setError(SubscriptionPlansErrors.TOGGLE_STATUS_FAILED);
            return false;
        } finally {
            setLoading(false);
        }
    };

    return { ToggleStatus, loading, error };
}
