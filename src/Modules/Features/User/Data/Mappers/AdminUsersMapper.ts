import { AdminUserPageResponse, AdminUserSelectorDTOSubscriptionStatusEnum } from "@/Generated/api/users";
import { AdminUsersPage } from "@users/Domain/Entities/AdminUser";
import {
    ADMIN_SUBSCRIPTION_STATUSES,
    AdminSubscriptionStatus,
} from "@users/Domain/Entities/AdminUserSubscription";

const ADMIN_SUBSCRIPTION_STATUS_LOOKUP: Record<string, AdminSubscriptionStatus> = {
    [AdminUserSelectorDTOSubscriptionStatusEnum.Created.toLowerCase()]: ADMIN_SUBSCRIPTION_STATUSES.Created,
    [AdminUserSelectorDTOSubscriptionStatusEnum.Active.toLowerCase()]: ADMIN_SUBSCRIPTION_STATUSES.Active,
    [AdminUserSelectorDTOSubscriptionStatusEnum.ToBeCancelled.toLowerCase()]: ADMIN_SUBSCRIPTION_STATUSES.ToBeCancelled,
    [AdminUserSelectorDTOSubscriptionStatusEnum.Cancelled.toLowerCase()]: ADMIN_SUBSCRIPTION_STATUSES.Cancelled,
    [AdminUserSelectorDTOSubscriptionStatusEnum.Inactive.toLowerCase()]: ADMIN_SUBSCRIPTION_STATUSES.Inactive,
    [AdminUserSelectorDTOSubscriptionStatusEnum.Trailing.toLowerCase()]: ADMIN_SUBSCRIPTION_STATUSES.Trailing,
};

function normalizeSubscriptionStatus(status: unknown): AdminSubscriptionStatus | null {
    if (typeof status !== "string") {
        return null;
    }
    const key = status.trim().toLowerCase();
    return ADMIN_SUBSCRIPTION_STATUS_LOOKUP[key] ?? null;
}

export default class AdminUsersMapper {
    public ToDomain(dto: AdminUserPageResponse): AdminUsersPage {
        return {
            Items: dto.items.map((user) => ({
                Id: user.id,
                Email: user.email,
                FirstName: user.firstName,
                LastName: user.lastName,
                SubscriptionStatus: normalizeSubscriptionStatus(user.subscriptionStatus),
            })),
            ContinuationToken: dto.continuationToken ?? null,
        };
    }
}
