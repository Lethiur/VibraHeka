import { useContext, useState } from "react";
import { ValidationErrors } from "fluentvalidation-ts";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import CreateSubscriptionPlanContext from "@subscriptionPlans/Admin/Presentation/Context/CreateSubscriptionPlanContext";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

export default function UseCreateSubscriptionPlan() {
    const UseCase = useContext(CreateSubscriptionPlanContext);

    const [loading, setLoading] = useState<boolean>(false);
    const [createdId, setCreatedId] = useState<string | null>(null);
    const [error, setError] = useState<SubscriptionPlansErrors | null>(null);
    const [validationErrors, setValidationErrors] = useState<ValidationErrors<CreateSubscriptionPlanEntity>>({});

    const CreateSubscriptionPlan = async (data: CreateSubscriptionPlanEntity): Promise<void> => {
        setLoading(true);
        setError(null);

        try {
            const result = await UseCase.Execute(data);
            setValidationErrors({});
            result.match(setCreatedId, setError);
        } catch (e: unknown) {
            if (e instanceof InvalidEntityError) {
                setValidationErrors(e.fieldErrors as ValidationErrors<CreateSubscriptionPlanEntity>);
                return;
            }
            setError(SubscriptionPlansErrors.GENERAL_ERROR);
        } finally {
            setLoading(false);
        }
    };

    return {
        CreateSubscriptionPlan,
        createdId,
        loading,
        error,
        validationErrors,
    };
}
