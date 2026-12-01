import { SellableItemType } from "@admin/catalog/Domain/Enums/SellableItemType";
import { SellableItemPriceEntity } from "./SellableItemPriceEntity";

export interface SellableItemEntity {
  SellableItemID: string;
  Type: SellableItemType;
  ReferenceID: string;
  Name: string;
  IsActive: boolean;
  Prices: SellableItemPriceEntity[];
}
