import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";
import { PriceKind } from "@catalog/Domain/Enums/PriceKind";
import { SellableItemType } from "@catalog/Domain/Enums/SellableItemType";
import { CreateSellableItemPriceEntity } from "@catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { SellableItemEntity } from "@catalog/Domain/Entities/SellableItemEntity";
import { SellableItemPriceEntity } from "@catalog/Domain/Entities/SellableItemPriceEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { BundleComponentEntity, BundleComponentProductType } from "@catalog/Domain/Entities/BundleComponentEntity";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { CreateBundleEntity } from "@catalog/Domain/Entities/CreateBundleEntity";
import { UpdateBundleEntity } from "@catalog/Domain/Entities/UpdateBundleEntity";
import {
  AdminGetBundlesResponseBundlesInner,
  BundleCreateRequest,
  BundleCreateRequestComponentsInner,
  BundleCreateRequestComponentsInnerProductTypeEnum,
  BundleGet200ResponseInnerComponentsInnerProductTypeEnum,
  UpdateBundleRequest,
} from "@/Generated/api/bundles";
import {
  CreatePriceRequest,
  CreatePriceRequestBillingIntervalEnum,
  CreatePriceResponse,
  GetPriceDetailsResponse,
  GetPriceDetailsResponseProductPricesInner,
  GetPriceDetailsResponseProductPricesInnerBillingIntervalEnum,
  GetPriceDetailsResponseProductPricesInnerPriceKindEnum,
  GetPriceDetailsResponseProductProductTypeEnum,
} from "@/Generated/api/prices";

export default class CatalogMapper {
  private readonly errorMap: Record<string, CatalogErrors> = {
    UNAUTHORIZED: CatalogErrors.UNAUTHORIZED,
    "U-002": CatalogErrors.UNAUTHORIZED,
    NETWORK_ERROR: CatalogErrors.NETWORK_ERROR,
    NOT_FOUND: CatalogErrors.NOT_FOUND,
    "CAT-018": CatalogErrors.NOT_FOUND,
  };

  public ToError(code: string, fallback: CatalogErrors): CatalogErrors {
    return this.errorMap[code] ?? fallback;
  }
  private mapProductType(type?: GetPriceDetailsResponseProductProductTypeEnum): SellableItemType {
    switch (type) {
      case GetPriceDetailsResponseProductProductTypeEnum.SubscriptionPlan:
        return SellableItemType.SubscriptionPlan;
      case GetPriceDetailsResponseProductProductTypeEnum.Bundle:
        return SellableItemType.Bundle;
      case GetPriceDetailsResponseProductProductTypeEnum.Product:
      default:
        return SellableItemType.Recording;
    }
  }

  private mapPriceKind(kind?: GetPriceDetailsResponseProductPricesInnerPriceKindEnum): PriceKind {
    switch (kind) {
      case GetPriceDetailsResponseProductPricesInnerPriceKindEnum.Recurring:
        return PriceKind.Recurring;
      case GetPriceDetailsResponseProductPricesInnerPriceKindEnum.OneTime:
      default:
        return PriceKind.OneTime;
    }
  }

  private mapBillingInterval(
    interval?: GetPriceDetailsResponseProductPricesInnerBillingIntervalEnum
  ): BillingInterval | undefined {
    switch (interval) {
      case GetPriceDetailsResponseProductPricesInnerBillingIntervalEnum.Monthly:
        return BillingInterval.Month;
      case GetPriceDetailsResponseProductPricesInnerBillingIntervalEnum.Year:
        return BillingInterval.Year;
      default:
        return undefined;
    }
  }

  private mapBillingIntervalToApi(
    interval?: BillingInterval
  ): CreatePriceRequestBillingIntervalEnum | undefined {
    switch (interval) {
      case BillingInterval.Month:
        return CreatePriceRequestBillingIntervalEnum.Monthly;
      case BillingInterval.Year:
        return CreatePriceRequestBillingIntervalEnum.Year;
      default:
        return undefined;
    }
  }

  public ToPriceDomain(dto: GetPriceDetailsResponseProductPricesInner): SellableItemPriceEntity {
    return {
      SellableItemPriceID: dto.priceId ?? "",
      SellableItemID: dto.productId ?? "",
      Amount: dto.amount ?? 0,
      Currency: dto.currencyCode ?? "",
      Kind: this.mapPriceKind(dto.priceKind),
      BillingInterval: this.mapBillingInterval(dto.billingInterval),
      ExternalProductID: "",
      ExternalPriceID: "",
      IsActive: dto.isActive ?? false,
    };
  }

  public ToSellableItemDomain(dto: GetPriceDetailsResponse): SellableItemEntity {
    const product = dto.product;
    return {
      SellableItemID: product.id ?? "",
      Type: this.mapProductType(product.productType),
      ReferenceID: product.referenceID ?? "",
      Name: product.name ?? "",
      IsActive: product.isActive ?? false,
      Prices: (product.prices ?? []).map((price) => this.ToPriceDomain(price)),
    };
  }

  public ToCreatePriceRequest(entity: CreateSellableItemPriceEntity): CreatePriceRequest {
    return {
      productId: entity.ReferenceID,
      amount: entity.Amount,
      currency: entity.Currency,
      active: true,
      billingInterval: this.mapBillingIntervalToApi(entity.BillingInterval),
    };
  }

  public ToCreatedPriceDomain(
    response: CreatePriceResponse,
    entity: CreateSellableItemPriceEntity
  ): SellableItemPriceEntity {
    return {
      SellableItemPriceID: response.priceId,
      SellableItemID: entity.ReferenceID,
      Amount: entity.Amount,
      Currency: entity.Currency,
      Kind: entity.Kind,
      BillingInterval: entity.BillingInterval,
      ExternalProductID: "",
      ExternalPriceID: "",
      IsActive: true,
    };
  }

  private mapBundleComponentProductType(
    type: BundleGet200ResponseInnerComponentsInnerProductTypeEnum
  ): BundleComponentProductType {
    switch (type) {
      case BundleGet200ResponseInnerComponentsInnerProductTypeEnum.Event:
        return "event";
      case BundleGet200ResponseInnerComponentsInnerProductTypeEnum.SubscriptionPlan:
        return "subscriptionPlan";
      case BundleGet200ResponseInnerComponentsInnerProductTypeEnum.DigitalRecording:
      default:
        return "digitalRecording";
    }
  }

  private mapBundleComponentProductTypeToApi(
    type: BundleComponentProductType
  ): BundleCreateRequestComponentsInnerProductTypeEnum {
    switch (type) {
      case "event":
        return BundleCreateRequestComponentsInnerProductTypeEnum.Event;
      case "subscriptionPlan":
        return BundleCreateRequestComponentsInnerProductTypeEnum.SubscriptionPlan;
      case "digitalRecording":
      default:
        return BundleCreateRequestComponentsInnerProductTypeEnum.DigitalRecording;
    }
  }

  private mapBundleComponentsToApi(
    components: BundleComponentEntity[]
  ): BundleCreateRequestComponentsInner[] {
    return components.map((component) => ({
      referenceId: component.ReferenceID,
      productType: this.mapBundleComponentProductTypeToApi(component.ProductType),
      quantity: component.Quantity,
    }));
  }

  public ToBundleDomain(dto: AdminGetBundlesResponseBundlesInner): BundleEntity {
    return {
      BundleID: dto.id,
      Name: dto.name,
      Description: dto.description ?? "",
      IsActive: dto.isActive ?? false,
      Components: dto.components.map((component) => ({
        ReferenceID: component.referenceId,
        ProductType: this.mapBundleComponentProductType(component.productType),
        Quantity: component.quantity,
      })),
      CreatedAt: dto.createdAt,
      LastUpdatedAt: dto.lastUpdatedAt,
    };
  }

  public ToCreateBundleRequest(entity: CreateBundleEntity): BundleCreateRequest {
    return {
      name: entity.Name,
      description: entity.Description,
      price: entity.Price,
      currency: entity.Currency,
      components: this.mapBundleComponentsToApi(entity.Components),
    };
  }

  public ToUpdateBundleRequest(entity: UpdateBundleEntity): UpdateBundleRequest {
    return {
      name: entity.Name,
      description: entity.Description,
      components: this.mapBundleComponentsToApi(entity.Components),
    };
  }
}
