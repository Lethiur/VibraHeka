import { PriceKind } from "@admin/catalog/Domain/Enums/PriceKind";
import { BillingInterval } from "@admin/catalog/Domain/Enums/BillingInterval";

export interface SellableItemPriceEntity {
  SellableItemPriceID: string;
  SellableItemID: string;
  Amount: number;
  Currency: string;
  Kind: PriceKind;
  BillingInterval?: BillingInterval;
  ExternalProductID: string;
  ExternalPriceID: string;
  IsActive: boolean;
}
