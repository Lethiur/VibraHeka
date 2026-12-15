import Subscription from "@users/Domain/Entities/Subscription";
import ISubscriptionCreation from "@users/Domain/Entities/ISubscriptionCreation";
import { OrderStatus } from "@users/Domain/Enums/OrderStatus";
import { SubscriptionStatus } from "@users/Domain/Enums/SubscriptionStatus";
import { AdminUpdateUserSubscriptionEntity } from "@users/Application/Entities/AdminUpdateUserSubscriptionEntity";
import {
    AdminUpdateUserSubscriptionRequest,
    AdminUserSubscriptionResponse,
    SubscriptionDetailsResponse,
    SubscriptionDetailsResponseStatusEnum,
    SubscriptionDetailsResponseSubscriptionStatusEnum,
    SubscriptionResponse,
} from "@/Generated/api/subscriptions";
import {
    ADMIN_ORDER_STATUSES,
    ADMIN_SUBSCRIPTION_STATUSES,
    AdminOrderStatus,
    AdminSubscriptionStatus,
    AdminUserSubscription,
} from "@users/Domain/Entities/AdminUserSubscription";

const ADMIN_ORDER_STATUS_LOOKUP: Record<string, AdminOrderStatus> = {
    draft: ADMIN_ORDER_STATUSES.Draft,
    pendingpayment: ADMIN_ORDER_STATUSES.PendingPayment,
    paid: ADMIN_ORDER_STATUSES.Paid,
    partiallyrefunded: ADMIN_ORDER_STATUSES.PartiallyRefunded,
    refunded: ADMIN_ORDER_STATUSES.Refunded,
    cancelled: ADMIN_ORDER_STATUSES.Cancelled,
    failed: ADMIN_ORDER_STATUSES.Failed,
};

const ADMIN_SUBSCRIPTION_STATUS_LOOKUP: Record<string, AdminSubscriptionStatus> = {
    created: ADMIN_SUBSCRIPTION_STATUSES.Created,
    active: ADMIN_SUBSCRIPTION_STATUSES.Active,
    tobecancelled: ADMIN_SUBSCRIPTION_STATUSES.ToBeCancelled,
    cancelled: ADMIN_SUBSCRIPTION_STATUSES.Cancelled,
    inactive: ADMIN_SUBSCRIPTION_STATUSES.Inactive,
    trailing: ADMIN_SUBSCRIPTION_STATUSES.Trailing,
    trialing: ADMIN_SUBSCRIPTION_STATUSES.Trailing,
};

export default class SubscriptionMapper {
    private normalizeAdminOrderStatus(status: unknown): AdminOrderStatus {
        const key = String(status ?? "").trim().toLowerCase();
        return ADMIN_ORDER_STATUS_LOOKUP[key] ?? ADMIN_ORDER_STATUSES.Draft;
    }

    private normalizeAdminSubscriptionStatus(status: unknown): AdminSubscriptionStatus {
        const key = String(status ?? "").trim().toLowerCase();
        return ADMIN_SUBSCRIPTION_STATUS_LOOKUP[key] ?? ADMIN_SUBSCRIPTION_STATUSES.Created;
    }

    public ToAdminUserSubscription(dto: AdminUserSubscriptionResponse): AdminUserSubscription {
        return {
            StartDate: dto.startDate,
            EndDate: dto.endDate,
            SubscriptionStatus: this.normalizeAdminSubscriptionStatus(dto.subscriptionStatus),
            OrderStatus: this.normalizeAdminOrderStatus(dto.orderStatus),
        };
    }

    public ToAdminUpdateUserSubscriptionRequest(
        entity: AdminUpdateUserSubscriptionEntity
    ): Omit<AdminUpdateUserSubscriptionRequest, "endDate" | "subscriptionStatus" | "orderStatus"> & {
        endDate?: string | null;
        subscriptionStatus?: AdminUpdateUserSubscriptionRequest["subscriptionStatus"] | null;
        orderStatus?: AdminUpdateUserSubscriptionRequest["orderStatus"] | null;
    } {
        return {
            ...(Object.prototype.hasOwnProperty.call(entity, "EndDate") && { endDate: entity.EndDate }),
            ...(Object.prototype.hasOwnProperty.call(entity, "SubscriptionStatus") && {
                subscriptionStatus: entity.SubscriptionStatus,
            }),
            ...(Object.prototype.hasOwnProperty.call(entity, "OrderStatus") && {
                orderStatus: entity.OrderStatus,
            }),
        };
    }

    private mapOrderStatus(status: SubscriptionDetailsResponseStatusEnum): OrderStatus {
        switch (String(status).toLowerCase()) {
            case "draft":
                return OrderStatus.PENDING;
            case "pendingpayment":
                return OrderStatus.PAYMENT_PENDING;
            case "paid":
                return OrderStatus.ORDER_PAYED;
            case "partiallyrefunded":
                return OrderStatus.INVOICE_PAYED;
            case "refunded":
            case "cancelled":
                return OrderStatus.CANCELLED;
            case "failed":
            case "paymentfailed":
                return OrderStatus.PAYMENT_FAILED;
            default:
                return OrderStatus.PENDING;
        }
    }

    private mapSubscriptionStatus(
        status: SubscriptionDetailsResponseSubscriptionStatusEnum
    ): SubscriptionStatus {
        switch (String(status).toLowerCase()) {
            case "created":
                return SubscriptionStatus.CREATED;
            case "active":
                return SubscriptionStatus.ACTIVE;
            case "tobecancelled":
                return SubscriptionStatus.TO_BE_CANCELLED;
            case "cancelled":
            case "inactive":
                return SubscriptionStatus.CANCELLED;
            case "trailing":
            case "trialing":
                return SubscriptionStatus.TRIALING;
            default:
                return SubscriptionStatus.CREATED;
        }
    }

    public ToDomain(dto: SubscriptionDetailsResponse): Subscription {
        return new Subscription(
            new Date(dto.startDate),
            new Date(dto.endDate),
            this.mapOrderStatus(dto.status),
            this.mapSubscriptionStatus(dto.subscriptionStatus),
            dto.checkoutSessionUrl || null,
            dto.checkoutSessionExpiresAt ? new Date(dto.checkoutSessionExpiresAt) : null,
        );
    }

    public ToCreationDomain(dto: SubscriptionResponse): ISubscriptionCreation {
        return {
            Url: dto.url,
            ExpiresAt: new Date(dto.expiresAt),
        };
    }
}
