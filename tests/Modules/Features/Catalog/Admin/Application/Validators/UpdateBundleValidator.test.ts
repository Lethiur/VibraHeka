import UpdateBundleValidator from "@catalog/Admin/Application/Validators/UpdateBundleValidator";
import { BundleApplicationErrors } from "@catalog/Admin/Application/Errors/BundleApplicationErrors";
import { BundleComponentProductType } from "@catalog/Domain/Entities/BundleComponentEntity";

describe("UpdateBundleValidator", () => {
  const validator = new UpdateBundleValidator();

  it("accepts valid name, description, product types, and positive integer quantities", () => {
    const errors = validator.validate({
      BundleID: "bundle-1",
      Name: "Kit actualizado",
      Description: "Descripcion actualizada",
      Components: [
        { ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 2 },
        { ReferenceID: "event-1", ProductType: "event", Quantity: 1 },
        { ReferenceID: "plan-1", ProductType: "subscriptionPlan", Quantity: 3 },
      ],
    });

    expect(errors).toEqual({});
  });

  it("validates Description required, whitespace, min length, and max length", () => {
    const emptyDesc = validator.validate({
      BundleID: "bundle-1",
      Name: "Kit actualizado",
      Description: "",
      Components: [{ ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 1 }],
    });
    const whitespaceDesc = validator.validate({
      BundleID: "bundle-1",
      Name: "Kit actualizado",
      Description: "   ",
      Components: [{ ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 1 }],
    });
    const shortDesc = validator.validate({
      BundleID: "bundle-1",
      Name: "Kit actualizado",
      Description: "ab",
      Components: [{ ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 1 }],
    });
    const longDesc = validator.validate({
      BundleID: "bundle-1",
      Name: "Kit actualizado",
      Description: "a".repeat(2001),
      Components: [{ ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 1 }],
    });

    expect(emptyDesc.Description).toBe(BundleApplicationErrors.DESCRIPTION_REQUIRED);
    expect(whitespaceDesc.Description).toBe(BundleApplicationErrors.DESCRIPTION_REQUIRED);
    expect(shortDesc.Description).toBe(BundleApplicationErrors.DESCRIPTION_TOO_SHORT);
    expect(longDesc.Description).toBe(BundleApplicationErrors.DESCRIPTION_TOO_LONG);
  });

  it("rejects empty name and empty components", () => {
    const emptyName = validator.validate({
      BundleID: "bundle-1",
      Name: "",
      Description: "Descripcion valida",
      Components: [{ ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 1 }],
    });
    const emptyComponents = validator.validate({
      BundleID: "bundle-1",
      Name: "Kit actualizado",
      Description: "Descripcion valida",
      Components: [],
    });

    expect(emptyName.Name).toBe(BundleApplicationErrors.NAME_REQUIRED);
    expect(emptyComponents.Components).toBe(BundleApplicationErrors.COMPONENTS_REQUIRED);
  });

  it("rejects invalid product types and non-positive or fractional quantities", () => {
    const invalidType = validator.validate({
      BundleID: "bundle-1",
      Name: "Kit actualizado",
      Description: "Descripcion valida",
      Components: [{ ReferenceID: "bundle-2", ProductType: "bundle" as BundleComponentProductType, Quantity: 1 }],
    });
    const invalidQuantity = validator.validate({
      BundleID: "bundle-1",
      Name: "Kit actualizado",
      Description: "Descripcion valida",
      Components: [{ ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 1.5 }],
    });

    expect(invalidType.Components).toBe(BundleApplicationErrors.COMPONENT_INVALID);
    expect(invalidQuantity.Components).toBe(BundleApplicationErrors.COMPONENT_INVALID);
  });

  it("rejects duplicate components by (ReferenceID, ProductType) while allowing same ReferenceID with distinct ProductType", () => {
    const duplicate = validator.validate({
      BundleID: "bundle-1",
      Name: "Kit actualizado",
      Description: "Descripcion valida",
      Components: [
        { ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 1 },
        { ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 2 },
      ],
    });
    const distinctType = validator.validate({
      BundleID: "bundle-1",
      Name: "Kit actualizado",
      Description: "Descripcion valida",
      Components: [
        { ReferenceID: "shared-1", ProductType: "digitalRecording", Quantity: 1 },
        { ReferenceID: "shared-1", ProductType: "event", Quantity: 1 },
      ],
    });

    expect(duplicate.Components).toBe(BundleApplicationErrors.COMPONENT_INVALID);
    expect(distinctType).toEqual({});
  });
});
