export const ADMIN_SUBSCRIPTION_STATUSES = {
    Created: "created",
    Active: "active",
    ToBeCancelled: "toBeCancelled",
    Cancelled: "cancelled",
    Inactive: "inactive",
    Trailing: "trailing",
} as const;

export type AdminSubscriptionStatus =
    (typeof ADMIN_SUBSCRIPTION_STATUSES)[keyof typeof ADMIN_SUBSCRIPTION_STATUSES];

export const ADMIN_ORDER_STATUSES = {
    Draft: "draft",
    PendingPayment: "pendingPayment",
    Paid: "Paid",
    PartiallyRefunded: "PartiallyRefunded",
    Refunded: "Refunded",
    Cancelled: "Cancelled",
    Failed: "Failed",
} as const;

export type AdminOrderStatus =
    (typeof ADMIN_ORDER_STATUSES)[keyof typeof ADMIN_ORDER_STATUSES];

export interface AdminUserSubscription {
    StartDate: string;
    EndDate: string;
    SubscriptionStatus: AdminSubscriptionStatus;
    OrderStatus: AdminOrderStatus;
}
