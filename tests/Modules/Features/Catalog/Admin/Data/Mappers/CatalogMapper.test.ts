import CatalogMapper from "@catalog/Admin/Data/Mappers/CatalogMapper";
import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";
import { PriceKind } from "@catalog/Domain/Enums/PriceKind";
import { SellableItemType } from "@catalog/Domain/Enums/SellableItemType";
import {
  CreatePriceRequestBillingIntervalEnum,
  GetPriceDetailsResponse,
  GetPriceDetailsResponseProductPricesInnerBillingIntervalEnum,
  GetPriceDetailsResponseProductPricesInnerPriceKindEnum,
  GetPriceDetailsResponseProductProductTypeEnum,
} from "@/Generated/api/prices";

describe("CatalogMapper", () => {
  const mapper = new CatalogMapper();

  describe("ToSellableItemDomain", () => {
    it("maps isActive, priceKind, and billingInterval accurately from OpenAPI DTO", () => {
      const dto: GetPriceDetailsResponse = {
        product: {
          id: "prod-1",
          referenceID: "ref-1",
          name: "Sesion de meditacion2",
          isActive: true,
          productType: GetPriceDetailsResponseProductProductTypeEnum.Product,
          prices: [
            {
              priceId: "price-1",
              productId: "prod-1",
              amount: 15,
              currencyCode: "EUR",
              priceKind: GetPriceDetailsResponseProductPricesInnerPriceKindEnum.Recurring,
              billingInterval: GetPriceDetailsResponseProductPricesInnerBillingIntervalEnum.Monthly,
              isActive: true,
            },
            {
              priceId: "price-2",
              productId: "prod-1",
              amount: 44,
              currencyCode: "EUR",
              priceKind: GetPriceDetailsResponseProductPricesInnerPriceKindEnum.OneTime,
              isActive: false,
            },
          ],
        },
      };

      const entity = mapper.ToSellableItemDomain(dto);

      expect(entity.SellableItemID).toBe("prod-1");
      expect(entity.ReferenceID).toBe("ref-1");
      expect(entity.Name).toBe("Sesion de meditacion2");
      expect(entity.Type).toBe(SellableItemType.Recording);
      expect(entity.Prices).toHaveLength(2);
      expect(entity.Prices[0]).toMatchObject({
        SellableItemPriceID: "price-1",
        SellableItemID: "prod-1",
        Amount: 15,
        Currency: "EUR",
        Kind: PriceKind.Recurring,
        BillingInterval: BillingInterval.Month,
        IsActive: true,
      });
      expect(entity.Prices[1]).toMatchObject({
        SellableItemPriceID: "price-2",
        SellableItemID: "prod-1",
        Amount: 44,
        Currency: "EUR",
        Kind: PriceKind.OneTime,
        BillingInterval: undefined,
        IsActive: false,
      });
    });

    it("maps Bundle productType to SellableItemType.Bundle", () => {
      const entity = mapper.ToSellableItemDomain({
        product: {
          id: "bundle-prod-1",
          referenceID: "bundle-1",
          name: "Pack Armonia",
          isActive: true,
          productType: GetPriceDetailsResponseProductProductTypeEnum.Bundle,
          prices: [],
        },
      });

      expect(entity.Type).toBe(SellableItemType.Bundle);
    });

    it("defaults missing isActive to false", () => {
      const price = mapper.ToPriceDomain({
        priceId: "price-3",
        productId: "prod-1",
        amount: 20,
        currencyCode: "EUR",
      });

      expect(price.IsActive).toBe(false);
    });
  });

  describe("ToCreatePriceRequest and ToCreatedPriceDomain", () => {
    it("sends active=true and maps created price with IsActive=true", () => {
      const entity = {
        ReferenceID: "prod-1",
        Amount: 44,
        Currency: "EUR",
        Kind: PriceKind.Recurring,
        BillingInterval: BillingInterval.Month,
      };

      const request = mapper.ToCreatePriceRequest(entity);
      expect(request).toEqual({
        productId: "prod-1",
        amount: 44,
        currency: "EUR",
        active: true,
        billingInterval: CreatePriceRequestBillingIntervalEnum.Monthly,
      });

      const created = mapper.ToCreatedPriceDomain({ priceId: "price-new" }, entity);
      expect(created).toMatchObject({
        SellableItemPriceID: "price-new",
        SellableItemID: "prod-1",
        Amount: 44,
        Currency: "EUR",
        Kind: PriceKind.Recurring,
        BillingInterval: BillingInterval.Month,
        IsActive: true,
      });
    });
  });
});
