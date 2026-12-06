export type BundleComponentProductType = "digitalRecording" | "subscriptionPlan" | "event";

export interface BundleComponentEntity {
  ReferenceID: string;
  ProductType: BundleComponentProductType;
  Quantity: number;
}
