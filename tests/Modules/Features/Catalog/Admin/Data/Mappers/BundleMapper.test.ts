import CatalogMapper from "@catalog/Admin/Data/Mappers/CatalogMapper";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { BundleGet200ResponseInnerComponentsInnerProductTypeEnum } from "@/Generated/api/bundles";

describe("CatalogMapper bundle mapping", () => {
  const mapper = new CatalogMapper();

  it("maps bundle list fields including description, timestamps, and isActive to the catalog domain", () => {
    const result = mapper.ToBundleDomain({
      id: "bundle-1",
      name: "Kit inicial",
      description: "Pack completo para empezar",
      isActive: true,
      createdAt: "2026-12-01T10:00:00Z",
      lastUpdatedAt: "2026-12-10T12:00:00Z",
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
      Description: "Pack completo para empezar",
      IsActive: true,
      CreatedAt: "2026-12-01T10:00:00Z",
      LastUpdatedAt: "2026-12-10T12:00:00Z",
      Components: [
        { ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 3 },
        { ReferenceID: "event-1", ProductType: "event", Quantity: 1 },
      ],
    });
  });

  it("maps create bundle fields to the initial API contract", () => {
    const request = mapper.ToCreateBundleRequest({
      Name: "Kit inicial",
      Description: "Incluye plan mensual",
      Price: 25,
      Currency: "EUR",
      Components: [{ ReferenceID: "plan-1", ProductType: "subscriptionPlan", Quantity: 2 }],
    });

    expect(request).toEqual({
      name: "Kit inicial",
      description: "Incluye plan mensual",
      price: 25,
      currency: "EUR",
      components: [{ referenceId: "plan-1", productType: "subscriptionPlan", quantity: 2 }],
    });
  });

  it("maps update bundle fields to UpdateBundleRequest", () => {
    const request = mapper.ToUpdateBundleRequest({
      BundleID: "bundle-1",
      Name: "Kit actualizado",
      Description: "Descripción actualizada del kit",
      Components: [
        { ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 2 },
        { ReferenceID: "event-1", ProductType: "event", Quantity: 1 },
      ],
    });

    expect(request).toEqual({
      name: "Kit actualizado",
      description: "Descripción actualizada del kit",
      components: [
        { referenceId: "recording-1", productType: "digitalRecording", quantity: 2 },
        { referenceId: "event-1", productType: "event", quantity: 1 },
      ],
    });
  });

  it("maps CAT-018 and U-002 API codes to domain errors", () => {
    expect(mapper.ToError("CAT-018", CatalogErrors.GENERAL_ERROR)).toBe(CatalogErrors.NOT_FOUND);
    expect(mapper.ToError("U-002", CatalogErrors.GENERAL_ERROR)).toBe(CatalogErrors.UNAUTHORIZED);
  });
});
