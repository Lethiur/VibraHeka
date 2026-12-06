import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import { AppendWithSingleActive } from "@core/Utils/Utils";
import CreatePriceContext from "@catalog/Admin/Presentation/Context/CreatePriceContext";
import { SELLABLE_ITEM_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetSellableItem";
import { CreateSellableItemPriceEntity } from "@catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { SellableItemEntity } from "@catalog/Domain/Entities/SellableItemEntity";
import { SellableItemPriceEntity } from "@catalog/Domain/Entities/SellableItemPriceEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export default function UseCreatePrice(refId?: string) {
  const UseCase = useContext(CreatePriceContext);
  const queryClient = useQueryClient();

  const mutation = GenericUseMutation<
    SellableItemPriceEntity,
    CatalogErrors,
    CreateSellableItemPriceEntity
  >(
    ["catalog", "createPrice", refId],
    (data) => UseCase.Execute(data),
    {
      fallbackError: CatalogErrors.CREATE_PRICE_FAILED,
      invalidateQueryKeys: refId ? [SELLABLE_ITEM_QUERY_KEY(refId)] : undefined,
      onSuccess: (createdPrice) => {
        if (!refId) return;

        queryClient.setQueryData<SellableItemEntity | null>(SELLABLE_ITEM_QUERY_KEY(refId), (prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            Prices: AppendWithSingleActive(prev.Prices, createdPrice),
          };
        });
      },
    },
  );

  const CreatePrice = async (data: CreateSellableItemPriceEntity): Promise<SellableItemPriceEntity | null> => {
    const result = await mutation.executeResult(data);
    return result.ok ? result.data : null;
  };

  return { CreatePrice, loading: mutation.loading, error: mutation.error };
}
