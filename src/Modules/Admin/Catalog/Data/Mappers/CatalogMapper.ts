import { BillingInterval } from "@admin/catalog/Domain/Enums/BillingInterval";
import { PriceKind } from "@admin/catalog/Domain/Enums/PriceKind";
import { SellableItemType } from "@admin/catalog/Domain/Enums/SellableItemType";
import { CreateSellableItemPriceEntity } from "@admin/catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { SellableItemEntity } from "@admin/catalog/Domain/Entities/SellableItemEntity";
import { SellableItemPriceEntity } from "@admin/catalog/Domain/Entities/SellableItemPriceEntity";
import { CatalogErrors } from "@admin/catalog/Domain/Errors/CatalogErrors";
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
    NETWORK_ERROR: CatalogErrors.NETWORK_ERROR,
    NOT_FOUND: CatalogErrors.NOT_FOUND,
  };

  public ToError(code: string, fallback: CatalogErrors): CatalogErrors {
    return this.errorMap[code] ?? fallback;
  }
  private mapProductType(type?: GetPriceDetailsResponseProductProductTypeEnum): SellableItemType {
    switch (type) {
      case GetPriceDetailsResponseProductProductTypeEnum.SubscriptionPlan:
        return SellableItemType.SubscriptionPlan;
      case GetPriceDetailsResponseProductProductTypeEnum.Bundle:
        return SellableItemType.Event;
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
}
