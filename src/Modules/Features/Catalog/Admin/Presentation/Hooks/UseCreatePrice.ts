import { useContext, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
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
  const [error, setError] = useState<CatalogErrors | null>(null);

  const mutation = useMutation<SellableItemPriceEntity, CatalogErrors, CreateSellableItemPriceEntity>({
    mutationFn: async (data: CreateSellableItemPriceEntity) => {
      const result = await UseCase.Execute(data);
      if (result.isErr()) {
        throw result.error;
      }
      return result.value;
    },
    onSuccess: async (createdPrice) => {
      if (!refId) return;

      queryClient.setQueryData<SellableItemEntity | null>(SELLABLE_ITEM_QUERY_KEY(refId), (prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          Prices: AppendWithSingleActive(prev.Prices, createdPrice),
        };
      });

      await queryClient.invalidateQueries({ queryKey: SELLABLE_ITEM_QUERY_KEY(refId) });
    },
  });

  const CreatePrice = async (data: CreateSellableItemPriceEntity): Promise<SellableItemPriceEntity | null> => {
    if (mutation.isPending) {
      return null;
    }

    setError(null);
    try {
      return await mutation.mutateAsync(data);
    } catch (e: unknown) {
      const domainError =
        typeof e === "string" && Object.values(CatalogErrors).includes(e as CatalogErrors)
          ? (e as CatalogErrors)
          : CatalogErrors.CREATE_PRICE_FAILED;
      setError(domainError);
      return null;
    }
  };

  return { CreatePrice, loading: mutation.isPending, error };
}
