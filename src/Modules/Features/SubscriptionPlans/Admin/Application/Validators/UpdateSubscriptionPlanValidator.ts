import { Validator } from "fluentvalidation-ts";
import { SubscriptionPlansApplicationErrors } from "@subscriptionPlans/Admin/Application/Errors/SubscriptionPlansApplicationErrors";
import { UpdateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/UpdateSubscriptionPlanEntity";

export default class UpdateSubscriptionPlanValidator extends Validator<UpdateSubscriptionPlanEntity> {
    constructor() {
        super();
        this.ruleFor("SubscriptionPlanID").notNull().notEmpty();

        this.ruleFor("Name")
            .notNull()
            .notEmpty()
            .withMessage(SubscriptionPlansApplicationErrors.NAME_REQUIRED)
            .minLength(3)
            .withMessage(SubscriptionPlansApplicationErrors.NAME_TOO_SHORT)
            .maxLength(200)
            .withMessage(SubscriptionPlansApplicationErrors.NAME_TOO_LONG);

        this.ruleFor("Description")
            .notNull()
            .notEmpty()
            .withMessage(SubscriptionPlansApplicationErrors.DESCRIPTION_REQUIRED)
            .minLength(3)
            .withMessage(SubscriptionPlansApplicationErrors.DESCRIPTION_TOO_SHORT)
            .maxLength(2000)
            .withMessage(SubscriptionPlansApplicationErrors.DESCRIPTION_TOO_LONG);
    }
}
