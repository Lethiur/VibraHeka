import {
    AdminOrderStatus,
    AdminSubscriptionStatus,
} from "@users/Domain/Entities/AdminUserSubscription";

export interface AdminUpdateUserSubscriptionEntity {
    UserID: string;
    EndDate?: string | null;
    SubscriptionStatus?: AdminSubscriptionStatus | null;
    OrderStatus?: AdminOrderStatus | null;
}
