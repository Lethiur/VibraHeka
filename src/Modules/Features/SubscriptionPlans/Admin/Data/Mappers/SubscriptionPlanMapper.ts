import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";
import { CreateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/CreateSubscriptionPlanEntity";
import { SubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/SubscriptionPlanEntity";
import { UpdateSubscriptionPlanEntity } from "@subscriptionPlans/Domain/Entities/UpdateSubscriptionPlanEntity";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import { parseErrorCode } from "@core/Domain/Errors/ParseErrorCode";
import {
    CreateSubscriptionPlanRequest,
    CreateSubscriptionPlanRequestBillingIntervalEnum,
    GetSubscriptionPlanResponsePlansInner,
    ModifySubscriptionPlanVisibilityRequest,
    UpdateSubscriptionPlanRequest,
} from "@/Generated/api/subscriptionplans";

export default class SubscriptionPlanMapper {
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
        return parseErrorCode(SubscriptionPlansErrors, code, fallback);
    }
}
