export interface CreateSellableItemPriceRequest {
  referenceID: string;
  amount: number;
  currency: string;
  kind: number;
  billingInterval?: number;
}
