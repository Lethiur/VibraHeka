import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import ToggleBundleVisibilityContext from "@catalog/Admin/Presentation/Context/ToggleBundleVisibilityContext";
import { BUNDLES_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetBundles";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export interface ToggleBundleVisibilityResult {
  ok: boolean;
  error?: CatalogErrors;
}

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

  const ToggleBundleVisibility = (
    bundleId: string,
    visible: boolean,
  ): Promise<ToggleBundleVisibilityResult> =>
    mutation.executeResult({ bundleId, visible });

  return {
    ToggleBundleVisibility,
    loading: mutation.loading,
    error: mutation.error,
    reset: mutation.reset,
  };
}
