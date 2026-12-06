import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import { SetSingleActiveItem } from "@core/Utils/Utils";
import TogglePriceContext from "@catalog/Admin/Presentation/Context/TogglePriceContext";
import { SELLABLE_ITEM_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetSellableItem";
import { SellableItemEntity } from "@catalog/Domain/Entities/SellableItemEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

interface TogglePriceVariables {
  priceId: string;
  productId: string;
}

export default function UseTogglePriceActive(refId?: string) {
  const UseCase = useContext(TogglePriceContext);
  const queryClient = useQueryClient();

  const mutation = GenericUseMutation<void, CatalogErrors, TogglePriceVariables>(
    ["catalog", "togglePriceActive", refId],
    ({ priceId, productId }) => UseCase.Execute(priceId, productId),
    {
      fallbackError: CatalogErrors.TOGGLE_FAILED,
      invalidateQueryKeys: refId ? [SELLABLE_ITEM_QUERY_KEY(refId)] : undefined,
      onSuccess: (_data, { priceId }) => {
        if (!refId) return;

        queryClient.setQueryData<SellableItemEntity | null>(SELLABLE_ITEM_QUERY_KEY(refId), (prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            Prices: SetSingleActiveItem(prev.Prices, (price) => price.SellableItemPriceID === priceId),
          };
        });
      },
    },
  );

  const TogglePrice = async (priceId: string, productId: string): Promise<boolean> => {
    const result = await mutation.executeResult({ priceId, productId });
    return result.ok;
  };

  return { TogglePrice, loading: mutation.loading, error: mutation.error };
}
