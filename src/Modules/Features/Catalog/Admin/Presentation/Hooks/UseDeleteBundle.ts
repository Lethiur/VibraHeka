import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import DeleteBundleContext from "@catalog/Admin/Presentation/Context/DeleteBundleContext";
import { BUNDLES_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetBundles";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export default function UseDeleteBundle() {
  const UseCase = useContext(DeleteBundleContext);
  const mutation = GenericUseMutation<void, CatalogErrors, string>(
    ["catalog", "deleteBundle"],
    (bundleId) => UseCase.Execute(bundleId),
    {
      fallbackError: CatalogErrors.DELETE_BUNDLE_FAILED,
      invalidateQueryKeys: [BUNDLES_QUERY_KEY],
    },
  );

  return {
    DeleteBundle: mutation.executeResult,
    loading: mutation.loading,
    error: mutation.error,
    reset: mutation.reset,
  };
}
