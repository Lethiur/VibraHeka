import { PriceKind } from "@catalog/Domain/Enums/PriceKind";
import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";

export interface CreateSellableItemPriceEntity {
  ReferenceID: string;
  Amount: number;
  Currency: string;
  Kind: PriceKind;
  BillingInterval?: BillingInterval;
}
