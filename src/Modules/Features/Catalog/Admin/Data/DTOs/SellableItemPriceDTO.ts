export interface SellableItemPriceDTO {
  sellableItemPriceID: string;
  sellableItemID: string;
  amount: number;
  currencyCode: string;
  kind: number;
  billingInterval?: number;
  externalProductID: string;
  externalPriceID: string;
  isActive: boolean;
}
