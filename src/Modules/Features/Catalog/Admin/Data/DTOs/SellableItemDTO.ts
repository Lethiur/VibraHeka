import { SellableItemPriceDTO } from "./SellableItemPriceDTO";

export interface SellableItemDTO {
  sellableItemID: string;
  type: number;
  referenceID: string;
  name: string;
  isActive: boolean;
  prices: SellableItemPriceDTO[];
}
