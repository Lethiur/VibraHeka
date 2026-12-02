import Subscription from "@users/Domain/Entities/Subscription";
import ISubscriptionCreation from "@users/Domain/Entities/ISubscriptionCreation";
import { OrderStatus } from "@users/Domain/Enums/OrderStatus";
import { SubscriptionStatus } from "@users/Domain/Enums/SubscriptionStatus";
import {
    SubscriptionDetailsResponse,
    SubscriptionDetailsResponseStatusEnum,
    SubscriptionDetailsResponseSubscriptionStatusEnum,
    SubscriptionResponse,
} from "@/Generated/api/subscriptions";

export default class SubscriptionMapper {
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
