import CreateBundleValidator from "@catalog/Admin/Application/Validators/CreateBundleValidator";
import { BundleApplicationErrors } from "@catalog/Admin/Application/Errors/BundleApplicationErrors";
import { BundleComponentProductType } from "@catalog/Domain/Entities/BundleComponentEntity";

describe("CreateBundleValidator", () => {
  const validator = new CreateBundleValidator();

  it("accepts valid product types and positive integer quantities greater than one", () => {
    const errors = validator.validate({
      Name: "Kit inicial",
      Price: 25,
      Currency: "EUR",
      Components: [
        { ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 3 },
        { ReferenceID: "event-1", ProductType: "event", Quantity: 1 },
        { ReferenceID: "plan-1", ProductType: "subscriptionPlan", Quantity: 2 },
      ],
    });

    expect(errors).toEqual({});
  });

  it("rejects empty components and non-positive or fractional quantities", () => {
    const emptyResult = validator.validate({
      Name: "Kit inicial",
      Price: 25,
      Currency: "EUR",
      Components: [],
    });
    const invalidQuantityResult = validator.validate({
      Name: "Kit inicial",
      Price: 25,
      Currency: "EUR",
      Components: [{ ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 1.5 }],
    });

    expect(emptyResult.Components).toBe(BundleApplicationErrors.COMPONENTS_REQUIRED);
    expect(invalidQuantityResult.Components).toBe(BundleApplicationErrors.COMPONENT_INVALID);
  });

  it("rejects unsupported product types", () => {
    const errors = validator.validate({
      Name: "Kit inicial",
      Price: 25,
      Currency: "EUR",
      Components: [{ ReferenceID: "bundle-1", ProductType: "bundle" as BundleComponentProductType, Quantity: 1 }],
    });

    expect(errors.Components).toBe(BundleApplicationErrors.COMPONENT_INVALID);
  });

  it("rejects duplicate components with the same ReferenceID and ProductType", () => {
    const duplicateErrors = validator.validate({
      Name: "Kit inicial",
      Price: 25,
      Currency: "EUR",
      Components: [
        { ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 1 },
        { ReferenceID: "recording-1", ProductType: "digitalRecording", Quantity: 2 },
      ],
    });

    const distinctTypeErrors = validator.validate({
      Name: "Kit inicial",
      Price: 25,
      Currency: "EUR",
      Components: [
        { ReferenceID: "shared-1", ProductType: "digitalRecording", Quantity: 1 },
        { ReferenceID: "shared-1", ProductType: "event", Quantity: 1 },
      ],
    });

    expect(duplicateErrors.Components).toBe(BundleApplicationErrors.COMPONENT_INVALID);
    expect(distinctTypeErrors).toEqual({});
  });
});
