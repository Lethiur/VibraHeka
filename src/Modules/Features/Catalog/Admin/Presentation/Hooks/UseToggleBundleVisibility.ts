import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import ToggleBundleVisibilityContext from "@catalog/Admin/Presentation/Context/ToggleBundleVisibilityContext";
import { BUNDLES_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetBundles";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

interface ToggleBundleVisibilityVariables {
  bundleId: string;
  visible: boolean;
}

export default function UseToggleBundleVisibility() {
  const UseCase = useContext(ToggleBundleVisibilityContext);
  const mutation = GenericUseMutation<void, CatalogErrors, ToggleBundleVisibilityVariables>(
    ["catalog", "toggleBundleVisibility"],
    ({ bundleId, visible }) => UseCase.Execute(bundleId, visible),
    {
      fallbackError: CatalogErrors.TOGGLE_BUNDLE_FAILED,
      invalidateQueryKeys: [BUNDLES_QUERY_KEY],
    },
  );

  return {
    ToggleBundleVisibility: mutation.executeResult,
    loading: mutation.loading,
    error: mutation.error,
    reset: mutation.reset,
  };
}
