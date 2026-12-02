import { useContext, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import ToggleSubscriptionPlanStatusContext from "@subscriptionPlans/Admin/Presentation/Context/ToggleSubscriptionPlanStatusContext";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { SUBSCRIPTION_PLANS_QUERY_KEY } from "@subscriptionPlans/Admin/Presentation/Hooks/UseGetSubscriptionPlans";

export default function UseToggleSubscriptionPlanStatus() {
    const UseCase = useContext(ToggleSubscriptionPlanStatusContext);
    const queryClient = useQueryClient();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<SubscriptionPlansErrors | null>(null);

    const ToggleStatus = async (
        id: string,
        activate: boolean
    ): Promise<{ ok: boolean; error?: SubscriptionPlansErrors }> => {
        setLoading(true);
        setError(null);

        try {
            const result = await UseCase.Execute(id, activate);
            if (result.isOk()) {
                queryClient.setQueryData<SubscriptionPlanEntity[]>(SUBSCRIPTION_PLANS_QUERY_KEY, (prev) =>
                    (prev ?? []).map((p) => (p.SubscriptionPlanID === id ? { ...p, IsActive: activate } : p))
                );
                return { ok: true };
            }
            setError(result.error);
            return { ok: false, error: result.error };
        } catch {
            setError(SubscriptionPlansErrors.TOGGLE_STATUS_FAILED);
            return { ok: false, error: SubscriptionPlansErrors.TOGGLE_STATUS_FAILED };
        } finally {
            setLoading(false);
        }
    };

    return { ToggleStatus, loading, error };
}
