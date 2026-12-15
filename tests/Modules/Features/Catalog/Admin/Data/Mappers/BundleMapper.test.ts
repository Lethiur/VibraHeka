import CatalogMapper from "@catalog/Admin/Data/Mappers/CatalogMapper";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { es } from "@core/i18n/locales/es";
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

  it("maps CAT-018 and US-013 API codes to domain errors", () => {
    expect(mapper.ToError("CAT-018", CatalogErrors.GENERAL_ERROR)).toBe(CatalogErrors.BUNDLE_NOT_FOUND);
    expect(mapper.ToError("US-013", CatalogErrors.GENERAL_ERROR)).toBe(CatalogErrors.NOT_AUTHORIZED);
  });

  it.each([
    ["US-013", CatalogErrors.NOT_AUTHORIZED],
    ["CAT-001", CatalogErrors.SELLABLE_ITEM_NOT_FOUND],
    ["CAT-002", CatalogErrors.PRICE_NOT_FOUND],
    ["CAT-003", CatalogErrors.FETCH_FAILED],
    ["CAT-004", CatalogErrors.FETCH_PRICE_FAILED],
    ["CAT-005", CatalogErrors.CREATE_PRICE_FAILED],
    ["CAT-006", CatalogErrors.INVALID_PRODUCT_TYPE],
    ["CAT-008", CatalogErrors.INVALID_PRODUCT_ID],
    ["CAT-009", CatalogErrors.INVALID_NAME],
    ["CAT-010", CatalogErrors.INVALID_DESCRIPTION],
    ["CAT-011", CatalogErrors.INVALID_PRICE],
    ["CAT-012", CatalogErrors.INVALID_BILLING_INTERVAL],
    ["CAT-013", CatalogErrors.INVALID_CURRENCY],
    ["CAT-015", CatalogErrors.TOGGLE_FAILED],
    ["CAT-016", CatalogErrors.UPDATE_BUNDLE_FAILED],
    ["CAT-018", CatalogErrors.BUNDLE_NOT_FOUND],
    ["CAT-019", CatalogErrors.FETCH_BUNDLES_FAILED],
    ["CAT-020", CatalogErrors.CREATE_BUNDLE_FAILED],
    ["CAT-021", CatalogErrors.INVALID_BUNDLE_COMPONENTS],
    ["E-999", CatalogErrors.UNEXPECTED_SERVER_ERROR],
  ])("maps %s to %s with Spanish translation", (code, expected) => {
    expect(mapper.ToError(code, CatalogErrors.GENERAL_ERROR)).toBe(expected);
    expect(es.translation.errors.catalog[expected]).toBeDefined();
  });

  it("returns fallback for unknown error codes", () => {
    expect(mapper.ToError("UNKNOWN-CODE", CatalogErrors.FETCH_FAILED)).toBe(CatalogErrors.FETCH_FAILED);
  });
});
