import SubscriptionPlanMapper from "@subscriptionPlans/Admin/Data/Mappers/SubscriptionPlanMapper";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import { es } from "@core/i18n/locales/es";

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

        it("maps a single CAT-009 validation code to an invalid-name error", () => {
            expect(
                mapper.ToError("CAT-009", SubscriptionPlansErrors.GENERAL_ERROR)
            ).toBe(SubscriptionPlansErrors.INVALID_NAME);
        });

        it("maps CAT-017 to a translated persistence failure", () => {
            expect(
                mapper.ToError("CAT-017", SubscriptionPlansErrors.GENERAL_ERROR)
            ).toBe(SubscriptionPlansErrors.PERSISTENCE_FAILED);
            expect(es.translation.errors.subscription_plans[SubscriptionPlansErrors.PERSISTENCE_FAILED])
                .toBe("No se pudo guardar el plan de suscripción.");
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
