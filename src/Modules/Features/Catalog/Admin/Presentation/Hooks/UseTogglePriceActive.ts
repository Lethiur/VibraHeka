import { useContext, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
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
  const [error, setError] = useState<CatalogErrors | null>(null);

  const mutation = useMutation<void, CatalogErrors, TogglePriceVariables>({
    mutationFn: async ({ priceId, productId }: TogglePriceVariables) => {
      const result = await UseCase.Execute(priceId, productId);
      if (result.isErr()) {
        throw result.error;
      }
    },
    onSuccess: async (_data, { priceId }) => {
      if (!refId) return;

      queryClient.setQueryData<SellableItemEntity | null>(SELLABLE_ITEM_QUERY_KEY(refId), (prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          Prices: SetSingleActiveItem(prev.Prices, (price) => price.SellableItemPriceID === priceId),
        };
      });

      await queryClient.invalidateQueries({ queryKey: SELLABLE_ITEM_QUERY_KEY(refId) });
    },
  });

  const TogglePrice = async (priceId: string, productId: string): Promise<boolean> => {
    if (mutation.isPending) {
      return false;
    }

    setError(null);
    try {
      await mutation.mutateAsync({ priceId, productId });
      return true;
    } catch (e: unknown) {
      const domainError =
        typeof e === "string" && Object.values(CatalogErrors).includes(e as CatalogErrors)
          ? (e as CatalogErrors)
          : CatalogErrors.TOGGLE_FAILED;
      setError(domainError);
      return false;
    }
  };

  return { TogglePrice, loading: mutation.isPending, error };
}
