import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";
import { AdminUpdateUserSubscriptionErrors } from "@users/Application/Errors/AdminUpdateUserSubscriptionErrors";
import AdminUpdateUserSubscriptionValidator from "@users/Application/Validators/AdminUpdateUserSubscriptionValidator";

describe("AdminUpdateUserSubscriptionValidator", () => {
    const validator = new AdminUpdateUserSubscriptionValidator();

    const buildEntity = (
        overrides: Partial<AdminUpdateUserSubscriptionEntity> = {}
    ): AdminUpdateUserSubscriptionEntity => ({
        UserID: "user-123",
        SubscriptionStatus: "active",
        ...overrides,
    });

    it("accepts a partial update with one supplied field", () => {
        expect(validator.validate(buildEntity())).toEqual({});
    });

    it("requires a non-whitespace user id and at least one non-null supplied update field", () => {
        expect(validator.validate(buildEntity({ UserID: "" })).UserID).toBe(
            AdminUpdateUserSubscriptionErrors.USER_ID_REQUIRED
        );
        expect(validator.validate(buildEntity({ UserID: "   " })).UserID).toBe(
            AdminUpdateUserSubscriptionErrors.USER_ID_REQUIRED
        );
        expect(
            validator.validate({ UserID: "user-123" }).UserID
        ).toBe(AdminUpdateUserSubscriptionErrors.UPDATE_FIELD_REQUIRED);
        expect(
            validator.validate({ UserID: "user-123", EndDate: undefined }).UserID
        ).toBe(AdminUpdateUserSubscriptionErrors.UPDATE_FIELD_REQUIRED);
        expect(
            validator.validate({ UserID: "user-123", EndDate: null }).UserID
        ).toBe(AdminUpdateUserSubscriptionErrors.UPDATE_FIELD_REQUIRED);
        expect(
            validator.validate({
                UserID: "user-123",
                EndDate: null,
                SubscriptionStatus: null,
                OrderStatus: null,
            }).UserID
        ).toBe(AdminUpdateUserSubscriptionErrors.UPDATE_FIELD_REQUIRED);
    });

    it("allows null alongside another field and rejects invalid or sentinel dates", () => {
        expect(
            validator.validate(buildEntity({ EndDate: null }))
        ).toEqual({});
        expect(
            validator.validate(buildEntity({ EndDate: "not-a-date" })).EndDate
        ).toBe(AdminUpdateUserSubscriptionErrors.INVALID_END_DATE);
        expect(
            validator.validate(buildEntity({ EndDate: "0001-01-01T00:00:00+00:00" })).EndDate
        ).toBe(AdminUpdateUserSubscriptionErrors.INVALID_END_DATE);
    });
});
