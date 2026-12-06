import { BundleComponentEntity } from "@catalog/Domain/Entities/BundleComponentEntity";

export const VALID_BUNDLE_PRODUCT_TYPES = ["digitalRecording", "subscriptionPlan", "event"];

export function hasValidBundleComponents(components: readonly BundleComponentEntity[]): boolean {
  return components.every(
    (component) =>
      Boolean(component.ReferenceID)
      && VALID_BUNDLE_PRODUCT_TYPES.includes(component.ProductType)
      && Number.isInteger(component.Quantity)
      && component.Quantity > 0,
  );
}

export function hasUniqueBundleComponents(components: readonly BundleComponentEntity[]): boolean {
  const seen = new Set(
    components.map((component) => `${component.ReferenceID}\0${component.ProductType}`),
  );
  return seen.size === components.length;
}
