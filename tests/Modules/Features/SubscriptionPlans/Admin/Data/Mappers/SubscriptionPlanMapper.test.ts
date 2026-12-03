import SubscriptionPlanMapper from "@subscriptionPlans/Admin/Data/Mappers/SubscriptionPlanMapper";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";

describe("SubscriptionPlanMapper", () => {
    const mapper = new SubscriptionPlanMapper();

    describe("ToUpdateRequest", () => {
        it("maps UpdateSubscriptionPlanEntity to UpdateSubscriptionPlanRequest", () => {
            const request = mapper.ToUpdateRequest({
                SubscriptionPlanID: "plan-1",
                Name: "Plan Esencial",
                Description: "Acceso mensual al catálogo",
                IncludesFullCatalog: true,
            });

            expect(request).toEqual({
                name: "Plan Esencial",
                description: "Acceso mensual al catálogo",
                includesFullCatalog: true,
            });
        });

        it("preserves IncludesFullCatalog as false", () => {
            const request = mapper.ToUpdateRequest({
                SubscriptionPlanID: "plan-2",
                Name: "Plan Básico",
                Description: "Sin catálogo completo",
                IncludesFullCatalog: false,
            });

            expect(request.includesFullCatalog).toBe(false);
        });
    });

    describe("ToError", () => {
        it("maps CAT-016 to SubscriptionPlansErrors.UPDATE_FAILED", () => {
            expect(
                mapper.ToError("CAT-016", SubscriptionPlansErrors.GENERAL_ERROR)
            ).toBe(SubscriptionPlansErrors.UPDATE_FAILED);
        });

        it("maps CAT-007 and CAT-001 to SubscriptionPlansErrors.NOT_FOUND", () => {
            expect(
                mapper.ToError("CAT-007", SubscriptionPlansErrors.GENERAL_ERROR)
            ).toBe(SubscriptionPlansErrors.NOT_FOUND);
            expect(
                mapper.ToError("CAT-001", SubscriptionPlansErrors.GENERAL_ERROR)
            ).toBe(SubscriptionPlansErrors.NOT_FOUND);
        });

        it("returns fallback for unknown error codes", () => {
            expect(
                mapper.ToError("UNMAPPED", SubscriptionPlansErrors.UPDATE_FAILED)
            ).toBe(SubscriptionPlansErrors.UPDATE_FAILED);
        });
    });
});
