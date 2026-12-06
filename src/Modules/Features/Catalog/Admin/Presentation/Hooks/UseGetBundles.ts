import { useContext } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import GetBundlesContext from "@catalog/Admin/Presentation/Context/GetBundlesContext";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export const BUNDLES_QUERY_KEY = ["catalog", "bundles"];

export default function UseGetBundles() {
  const UseCase = useContext(GetBundlesContext);
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery<BundleEntity[], CatalogErrors>({
    queryKey: BUNDLES_QUERY_KEY,
    queryFn: async () => {
      const result = await UseCase.Execute();
      if (result.isErr()) throw result.error;
      return result.value;
    },
  });

  return {
    bundles: data ?? [],
    loading: isLoading,
    error: error ?? null,
    refetch: () => queryClient.invalidateQueries({ queryKey: BUNDLES_QUERY_KEY }),
  };
}
