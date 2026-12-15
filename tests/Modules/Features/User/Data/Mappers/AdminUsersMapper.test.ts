import AdminUsersMapper from "@users/Data/Mappers/AdminUsersMapper";
import {
    AdminUserPageResponse,
    AdminUserSelectorDTOSubscriptionStatusEnum,
} from "@/Generated/api/users";
import { ADMIN_SUBSCRIPTION_STATUSES } from "@users/Domain/Entities/AdminUserSubscription";

describe("AdminUsersMapper", () => {
    const mapper = new AdminUsersMapper();

    it("maps user data, normalizes subscriptionStatus, and preserves the backend continuation cursor", () => {
        const dto: AdminUserPageResponse = {
            items: [
                {
                    id: "u-1",
                    email: "ana@example.com",
                    firstName: "Ana",
                    lastName: "Pérez",
                    subscriptionStatus: AdminUserSelectorDTOSubscriptionStatusEnum.Active,
                },
                {
                    id: "u-2",
                    email: "luis@example.com",
                    firstName: "Luis",
                    lastName: "García",
                    subscriptionStatus: AdminUserSelectorDTOSubscriptionStatusEnum.Trailing,
                },
                {
                    id: "u-3",
                    email: "eva@example.com",
                    firstName: "Eva",
                    lastName: "Soto",
                },
            ],
            continuationToken: "opaque-cursor",
        };

        expect(mapper.ToDomain(dto)).toEqual({
            Items: [
                {
                    Id: "u-1",
                    Email: "ana@example.com",
                    FirstName: "Ana",
                    LastName: "Pérez",
                    SubscriptionStatus: ADMIN_SUBSCRIPTION_STATUSES.Active,
                },
                {
                    Id: "u-2",
                    Email: "luis@example.com",
                    FirstName: "Luis",
                    LastName: "García",
                    SubscriptionStatus: ADMIN_SUBSCRIPTION_STATUSES.Trailing,
                },
                {
                    Id: "u-3",
                    Email: "eva@example.com",
                    FirstName: "Eva",
                    LastName: "Soto",
                    SubscriptionStatus: null,
                },
            ],
            ContinuationToken: "opaque-cursor",
        });
    });

    it("normalizes subscriptionStatus case-insensitively and returns null for null, undefined, or unrecognized values", () => {
        const dto = {
            items: [
                {
                    id: "u-1",
                    email: "a@example.com",
                    firstName: "A",
                    lastName: "One",
                    subscriptionStatus: "TOBECANCELLED",
                },
                {
                    id: "u-2",
                    email: "b@example.com",
                    firstName: "B",
                    lastName: "Two",
                    subscriptionStatus: " Active ",
                },
                {
                    id: "u-3",
                    email: "c@example.com",
                    firstName: "C",
                    lastName: "Three",
                    subscriptionStatus: null,
                },
                {
                    id: "u-4",
                    email: "d@example.com",
                    firstName: "D",
                    lastName: "Four",
                    subscriptionStatus: "unknownStatus",
                },
            ],
            continuationToken: null,
        } as unknown as AdminUserPageResponse;

        expect(mapper.ToDomain(dto)).toEqual({
            Items: [
                {
                    Id: "u-1",
                    Email: "a@example.com",
                    FirstName: "A",
                    LastName: "One",
                    SubscriptionStatus: ADMIN_SUBSCRIPTION_STATUSES.ToBeCancelled,
                },
                {
                    Id: "u-2",
                    Email: "b@example.com",
                    FirstName: "B",
                    LastName: "Two",
                    SubscriptionStatus: ADMIN_SUBSCRIPTION_STATUSES.Active,
                },
                {
                    Id: "u-3",
                    Email: "c@example.com",
                    FirstName: "C",
                    LastName: "Three",
                    SubscriptionStatus: null,
                },
                {
                    Id: "u-4",
                    Email: "d@example.com",
                    FirstName: "D",
                    LastName: "Four",
                    SubscriptionStatus: null,
                },
            ],
            ContinuationToken: null,
        });
    });
});
