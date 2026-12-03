import UpdateSubscriptionPlanValidator from "@subscriptionPlans/Admin/Application/Validators/UpdateSubscriptionPlanValidator";
import { SubscriptionPlansApplicationErrors } from "@subscriptionPlans/Admin/Application/Errors/SubscriptionPlansApplicationErrors";
import { UpdateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/UpdateSubscriptionPlanEntity";

describe("UpdateSubscriptionPlanValidator", () => {
    const validator = new UpdateSubscriptionPlanValidator();

    const buildValidEntity = (
        overrides: Partial<UpdateSubscriptionPlanEntity> = {}
    ): UpdateSubscriptionPlanEntity => ({
        SubscriptionPlanID: "22222222-2222-2222-2222-222222222222",
        Name: "Plan Armonía",
        Description: "Acceso completo al catálogo de grabaciones",
        IncludesFullCatalog: true,
        ...overrides,
    });

    it("passes validation for a valid subscription plan update entity", () => {
        const errors = validator.validate(buildValidEntity());
        expect(errors).toEqual({});
    });

    it("passes validation at boundary lengths", () => {
        expect(
            validator.validate(
                buildValidEntity({ Name: "abc", Description: "xyz" })
            )
        ).toEqual({});

        expect(
            validator.validate(
                buildValidEntity({
                    Name: "n".repeat(200),
                    Description: "d".repeat(2000),
                })
            )
        ).toEqual({});
    });

    it("fails when SubscriptionPlanID is empty", () => {
        const errors = validator.validate(
            buildValidEntity({ SubscriptionPlanID: "" })
        );
        expect(errors.SubscriptionPlanID).toBeDefined();
    });

    it("fails when Name is empty, too short, or too long", () => {
        expect(validator.validate(buildValidEntity({ Name: "" })).Name).toBe(
            SubscriptionPlansApplicationErrors.NAME_REQUIRED
        );
        expect(validator.validate(buildValidEntity({ Name: "ab" })).Name).toBe(
            SubscriptionPlansApplicationErrors.NAME_TOO_SHORT
        );
        expect(
            validator.validate(buildValidEntity({ Name: "a".repeat(201) })).Name
        ).toBe(SubscriptionPlansApplicationErrors.NAME_TOO_LONG);
    });

    it("fails when Description is empty, too short, or too long", () => {
        expect(
            validator.validate(buildValidEntity({ Description: "" })).Description
        ).toBe(SubscriptionPlansApplicationErrors.DESCRIPTION_REQUIRED);
        expect(
            validator.validate(buildValidEntity({ Description: "ab" }))
                .Description
        ).toBe(SubscriptionPlansApplicationErrors.DESCRIPTION_TOO_SHORT);
        expect(
            validator.validate(
                buildValidEntity({ Description: "d".repeat(2001) })
            ).Description
        ).toBe(SubscriptionPlansApplicationErrors.DESCRIPTION_TOO_LONG);
    });
});
