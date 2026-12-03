import { useCallback, useContext, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ValidationErrors } from "fluentvalidation-ts";
import { SELLABLE_ITEM_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetSellableItem";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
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

    const [error, setError] = useState<SubscriptionPlansErrors | null>(null);
    const [validationErrors, setValidationErrors] = useState<ValidationErrors<UpdateSubscriptionPlanEntity>>({});

    const mutation = useMutation<void, SubscriptionPlansErrors | InvalidEntityError<UpdateSubscriptionPlanEntity>, UpdateSubscriptionPlanEntity>({
        mutationFn: async (data: UpdateSubscriptionPlanEntity) => {
            const result = await UseCase.Execute(data);
            if (result.isErr()) {
                throw result.error;
            }
        },
        onSuccess: async (_data, variables) => {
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
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_PLANS_QUERY_KEY }),
                queryClient.invalidateQueries({ queryKey: SELLABLE_ITEM_QUERY_KEY(variables.SubscriptionPlanID) }),
            ]);
        },
    });

    const Reset = useCallback((): void => {
        setError(null);
        setValidationErrors({});
        mutation.reset();
    }, [mutation]);

    const UpdateSubscriptionPlan = async (
        data: UpdateSubscriptionPlanEntity
    ): Promise<UpdateSubscriptionPlanResult> => {
        if (mutation.isPending) {
            return { ok: false };
        }

        setError(null);
        setValidationErrors({});

        try {
            await mutation.mutateAsync(data);
            return { ok: true };
        } catch (e: unknown) {
            if (e instanceof InvalidEntityError) {
                setValidationErrors(e.fieldErrors as ValidationErrors<UpdateSubscriptionPlanEntity>);
                return { ok: false };
            }
            const domainError =
                typeof e === "string" && Object.values(SubscriptionPlansErrors).includes(e as SubscriptionPlansErrors)
                    ? (e as SubscriptionPlansErrors)
                    : SubscriptionPlansErrors.UPDATE_FAILED;
            setError(domainError);
            return { ok: false, error: domainError };
        }
    };

    return {
        UpdateSubscriptionPlan,
        Reset,
        loading: mutation.isPending,
        error,
        validationErrors,
    };
}
