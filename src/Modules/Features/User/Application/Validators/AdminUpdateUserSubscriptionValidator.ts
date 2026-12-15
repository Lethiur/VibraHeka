import { Validator } from "fluentvalidation-ts";
import { AdminUpdateUserSubscriptionErrors } from "@users/Application/Errors/AdminUpdateUserSubscriptionErrors";
import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";

export default class AdminUpdateUserSubscriptionValidator extends Validator<AdminUpdateUserSubscriptionEntity> {
    constructor() {
        super();

        this.ruleFor("UserID")
            .notNull()
            .withMessage(AdminUpdateUserSubscriptionErrors.USER_ID_REQUIRED)
            .must((userId) => typeof userId === "string" && userId.trim().length > 0)
            .withMessage(AdminUpdateUserSubscriptionErrors.USER_ID_REQUIRED);

        this.ruleFor("UserID")
            .must((_, entity) =>
                ["EndDate", "SubscriptionStatus", "OrderStatus"].some((field) => {
                    if (!Object.prototype.hasOwnProperty.call(entity, field)) {
                        return false;
                    }
                    const value = entity[field as keyof AdminUpdateUserSubscriptionEntity];
                    return value !== undefined && value !== null;
                })
            )
            .withMessage(AdminUpdateUserSubscriptionErrors.UPDATE_FIELD_REQUIRED);

        this.ruleFor("EndDate")
            .must((endDate) => {
                if (endDate === undefined || endDate === null) {
                    return true;
                }
                const timestamp = Date.parse(endDate);
                if (Number.isNaN(timestamp)) {
                    return false;
                }
                return new Date(timestamp).getUTCFullYear() >= 1000;
            })
            .withMessage(AdminUpdateUserSubscriptionErrors.INVALID_END_DATE);
    }
}
