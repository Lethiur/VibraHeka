import CatalogMapper from "@catalog/Admin/Data/Mappers/CatalogMapper";
import {
  BundleGet200ResponseInnerComponentsInnerProductTypeEnum,
  BundleGet200ResponseInnerPricesInnerKindEnum,
  BundleGet200ResponseInnerTypeEnum,
} from "@/Generated/api/bundles";

describe("CatalogMapper bundle mapping", () => {
  const mapper = new CatalogMapper();

  it("maps bundle list fields to the catalog domain", () => {
    const result = mapper.ToBundleDomain({
      id: "bundle-1",
      name: "Kit inicial",
      type: BundleGet200ResponseInnerTypeEnum.Bundle,
      sellableItemId: "sellable-1",
      prices: [
        {
          id: "price-1",
          amount: 25,
          currency: "EUR",
          kind: BundleGet200ResponseInnerPricesInnerKindEnum.OneTime,
        },
      ],
      components: [
        {
          referenceId: "recording-1",
          productType: BundleGet200ResponseInnerComponentsInnerProductTypeEnum.DigitalRecording,
          quantity: 3,
        },
        {
          referenceId: "event-1",
          productType: BundleGet200ResponseInnerComponentsInnerProductTypeEnum.Event,
          quantity: 1,
        },
      ],
    });

    expect(result).toEqual({
      BundleID: "bundle-1",
      Name: "Kit inicial",
      Type: "bundle",
      SellableItemID: "sellable-1",
      Prices: [{ PriceID: "price-1", Amount: 25, Currency: "EUR" }],
      Components: [
        { ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 3 },
        { ReferenceID: "event-1", ProductType: "event", Quantity: 1 },
      ],
    });
  });

  it("maps create bundle fields to the initial API contract", () => {
    const request = mapper.ToCreateBundleRequest({
      Name: "Kit inicial",
      Price: 25,
      Currency: "EUR",
      Components: [{ ReferenceID: "plan-1", ProductType: "subscriptionPlan", Quantity: 2 }],
    });

    expect(request).toEqual({
      name: "Kit inicial",
      price: 25,
      currency: "EUR",
      components: [{ referenceId: "plan-1", productType: "subscriptionPlan", quantity: 2 }],
    });
  });
});
