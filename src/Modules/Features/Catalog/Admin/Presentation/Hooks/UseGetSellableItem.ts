import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseQuery from "@core/Presentation/Hooks/GenericUseQuery";
import GetSellableItemContext from "@catalog/Admin/Presentation/Context/GetSellableItemContext";
import { SellableItemEntity } from "@catalog/Domain/Entities/SellableItemEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export const SELLABLE_ITEM_QUERY_KEY = (refId: string) => ["catalog", "sellableItem", refId];

export default function UseGetSellableItem(refId: string) {
  const UseCase = useContext(GetSellableItemContext);
  const queryClient = useQueryClient();

  const { data, isLoading, error } = GenericUseQuery<SellableItemEntity, CatalogErrors>(
    SELLABLE_ITEM_QUERY_KEY(refId),
    () => UseCase.Execute(refId),
    { enabled: !!refId },
  );

  const refetch = () => queryClient.invalidateQueries({ queryKey: SELLABLE_ITEM_QUERY_KEY(refId) });

  return {
    item: data ?? null,
    loading: isLoading,
    error: error ?? null,
    refetch,
  };
}
