import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";
import SubscriptionMapper from "@users/Data/Mappers/SubscriptionMapper";
import { AdminUserSubscriptionResponse } from "@/Generated/api/subscriptions";

describe("SubscriptionMapper.ToAdminUpdateUserSubscriptionRequest", () => {
    const mapper = new SubscriptionMapper();

    it("maps only the supplied fields", () => {
        const entity: AdminUpdateUserSubscriptionEntity = {
            UserID: "user-123",
            SubscriptionStatus: "active",
        };

        expect(mapper.ToAdminUpdateUserSubscriptionRequest(entity)).toEqual({
            subscriptionStatus: "active",
        });
    });

    it("retains explicit null values for nullable fields", () => {
        const entity: AdminUpdateUserSubscriptionEntity = {
            UserID: "user-123",
            EndDate: null,
            OrderStatus: null,
        };

        expect(mapper.ToAdminUpdateUserSubscriptionRequest(entity)).toEqual({
            endDate: null,
            orderStatus: null,
        });
    });
});

describe("SubscriptionMapper.ToAdminUserSubscription", () => {
    const mapper = new SubscriptionMapper();

    it.each([
        ["draft", "draft"],
        ["Draft", "draft"],
        ["pendingPayment", "pendingPayment"],
        ["PendingPayment", "pendingPayment"],
        ["paid", "Paid"],
        ["Paid", "Paid"],
        ["partiallyRefunded", "PartiallyRefunded"],
        ["PartiallyRefunded", "PartiallyRefunded"],
        ["refunded", "Refunded"],
        ["cancelled", "Cancelled"],
        ["failed", "Failed"],
    ])("normalizes orderStatus %s to canonical %s", (rawStatus, expectedStatus) => {
        const dto = {
            startDate: "2026-01-01T00:00:00.000Z",
            endDate: "2026-12-31T00:00:00.000Z",
            subscriptionStatus: "active",
            orderStatus: rawStatus,
        } as unknown as AdminUserSubscriptionResponse;

        expect(mapper.ToAdminUserSubscription(dto).OrderStatus).toBe(expectedStatus);
    });

    it.each([
        ["created", "created"],
        ["ACTIVE", "active"],
        ["tobecancelled", "toBeCancelled"],
        ["toBeCancelled", "toBeCancelled"],
        ["cancelled", "cancelled"],
        ["inactive", "inactive"],
        ["trailing", "trailing"],
        ["trialing", "trailing"],
    ])("normalizes subscriptionStatus %s to canonical %s", (rawStatus, expectedStatus) => {
        const dto = {
            startDate: "2026-01-01T00:00:00.000Z",
            endDate: "2026-12-31T00:00:00.000Z",
            subscriptionStatus: rawStatus,
            orderStatus: "paid",
        } as unknown as AdminUserSubscriptionResponse;

        expect(mapper.ToAdminUserSubscription(dto).SubscriptionStatus).toBe(expectedStatus);
    });
});
