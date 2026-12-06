import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseQuery from "@core/Presentation/Hooks/GenericUseQuery";
import GetBundlesContext from "@catalog/Admin/Presentation/Context/GetBundlesContext";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export const BUNDLES_QUERY_KEY = ["catalog", "bundles"];

export default function UseGetBundles() {
  const UseCase = useContext(GetBundlesContext);
  const queryClient = useQueryClient();
  const { data, isLoading, error } = GenericUseQuery<BundleEntity[], CatalogErrors>(
    BUNDLES_QUERY_KEY,
    () => UseCase.Execute(),
  );

  return {
    bundles: data ?? [],
    loading: isLoading,
    error: error ?? null,
    refetch: () => queryClient.invalidateQueries({ queryKey: BUNDLES_QUERY_KEY }),
  };
}
