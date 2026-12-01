import { Validator } from "fluentvalidation-ts";
import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";
import { CurrencyIsoCode } from "@events/Domain/Enums/CurrencyIsoCode";
import { SubscriptionPlansApplicationErrors } from "@subscriptionPlans/Admin/Application/Errors/SubscriptionPlansApplicationErrors";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";

export default class CreateSubscriptionPlanValidator extends Validator<CreateSubscriptionPlanEntity> {
    constructor() {
        super();
        this.ruleFor("Name")
            .notNull()
            .notEmpty()
            .withMessage(SubscriptionPlansApplicationErrors.NAME_REQUIRED)
            .minLength(3)
            .withMessage(SubscriptionPlansApplicationErrors.NAME_TOO_SHORT);

        this.ruleFor("Description")
            .notNull()
            .notEmpty()
            .withMessage(SubscriptionPlansApplicationErrors.DESCRIPTION_REQUIRED)
            .minLength(3)
            .withMessage(SubscriptionPlansApplicationErrors.DESCRIPTION_TOO_SHORT);

        this.ruleFor("Price")
            .must((value) => value > 0)
            .withMessage(SubscriptionPlansApplicationErrors.PRICE_REQUIRED);

        this.ruleFor("CurrencyCode")
            .must((value) => Object.values(CurrencyIsoCode).includes(value))
            .withMessage(SubscriptionPlansApplicationErrors.CURRENCY_REQUIRED);

        this.ruleFor("BillingInterval")
            .must((value) => value === BillingInterval.Month || value === BillingInterval.Year)
            .withMessage(SubscriptionPlansApplicationErrors.BILLING_INTERVAL_REQUIRED);
    }
}
