import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { UpdateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/UpdateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import {
    CreateSubscriptionPlanRequest,
    CreateSubscriptionPlanRequestBillingIntervalEnum,
    GetSubscriptionPlanResponsePlansInner,
    ModifySubscriptionPlanVisibilityRequest,
    UpdateSubscriptionPlanRequest,
} from "@/Generated/api/subscriptionplans";

export default class SubscriptionPlanMapper {
    private readonly errorMap: Record<string, SubscriptionPlansErrors> = {
        UNAUTHORIZED: SubscriptionPlansErrors.UNAUTHORIZED,
        NETWORK_ERROR: SubscriptionPlansErrors.NETWORK_ERROR,
        NOT_FOUND: SubscriptionPlansErrors.NOT_FOUND,
        "CAT-001": SubscriptionPlansErrors.NOT_FOUND,
        "CAT-005": SubscriptionPlansErrors.CREATE_FAILED,
        "CAT-006": SubscriptionPlansErrors.TOGGLE_STATUS_FAILED,
        "CAT-007": SubscriptionPlansErrors.NOT_FOUND,
        "CAT-008": SubscriptionPlansErrors.TOGGLE_STATUS_FAILED,
        "CAT-009": SubscriptionPlansErrors.INVALID_NAME,
        "CAT-010": SubscriptionPlansErrors.INVALID_DESCRIPTION,
        "CAT-011": SubscriptionPlansErrors.INVALID_PRICE,
        "CAT-012": SubscriptionPlansErrors.INVALID_BILLING_INTERVAL,
        "CAT-013": SubscriptionPlansErrors.INVALID_CURRENCY,
        "CAT-014": SubscriptionPlansErrors.LIST_FAILED,
        "CAT-015": SubscriptionPlansErrors.TOGGLE_STATUS_FAILED,
        "CAT-016": SubscriptionPlansErrors.UPDATE_FAILED,
        "CAT-017": SubscriptionPlansErrors.PERSISTENCE_FAILED,
    };

    public ToDomain(dto: GetSubscriptionPlanResponsePlansInner): SubscriptionPlanEntity {
        return {
            SubscriptionPlanID: dto.id ?? "",
            Name: dto.name ?? "",
            Description: dto.description ?? "",
            IsActive: dto.isActive ?? false,
            IncludesFullCatalog: dto.includesFullCatalog ?? false,
            CreatedAt: dto.createdAt ?? "",
            LastUpdatedAt: dto.lastUpdatedAt ?? "",
        };
    }

    private mapBillingInterval(interval: BillingInterval): CreateSubscriptionPlanRequestBillingIntervalEnum {
        return interval === BillingInterval.Year
            ? CreateSubscriptionPlanRequestBillingIntervalEnum.Year
            : CreateSubscriptionPlanRequestBillingIntervalEnum.Monthly;
    }

    public ToCreateRequest(entity: CreateSubscriptionPlanEntity): CreateSubscriptionPlanRequest {
        return {
            name: entity.Name,
            description: entity.Description,
            price: entity.Price,
            currency: entity.CurrencyCode,
            billingInterval: this.mapBillingInterval(entity.BillingInterval),
            includesFullCatalog: entity.IncludesFullCatalog,
        };
    }

    public ToUpdateRequest(entity: UpdateSubscriptionPlanEntity): UpdateSubscriptionPlanRequest {
        return {
            name: entity.Name,
            description: entity.Description,
            includesFullCatalog: entity.IncludesFullCatalog,
        };
    }

    public ToModifyVisibilityRequest(
        subscriptionPlanId: string,
        visible: boolean
    ): ModifySubscriptionPlanVisibilityRequest {
        return {
            subscriptionPlanId,
            visible,
        };
    }

    public ToError(code: string, fallback: SubscriptionPlansErrors): SubscriptionPlansErrors {
        return this.errorMap[code] ?? fallback;
    }
}
