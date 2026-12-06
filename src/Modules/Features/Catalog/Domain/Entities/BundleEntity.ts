import { BundleComponentEntity } from "@catalog/Domain/Entities/BundleComponentEntity";

export interface BundlePriceEntity {
  PriceID: string;
  Amount: number;
  Currency: string;
}

export interface BundleEntity {
  BundleID: string;
  Name: string;
  IsActive: boolean;
  Type: string;
  SellableItemID: string;
  Prices: BundlePriceEntity[];
  Components: BundleComponentEntity[];
}
