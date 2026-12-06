import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import UpdateBundleContext from "@catalog/Admin/Presentation/Context/UpdateBundleContext";
import { BUNDLES_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetBundles";
import { UpdateBundleEntity } from "@catalog/Domain/Entities/UpdateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export default function UseUpdateBundle() {
  const UseCase = useContext(UpdateBundleContext);
  const mutation = GenericUseMutation<void, CatalogErrors, UpdateBundleEntity>(
    ["catalog", "updateBundle"],
    (data) => UseCase.Execute(data),
    {
      fallbackError: CatalogErrors.GENERAL_ERROR,
      invalidateQueryKeys: [BUNDLES_QUERY_KEY],
    },
  );

  const UpdateBundle = async (data: UpdateBundleEntity): Promise<boolean> => {
    const result = await mutation.executeResult(data);
    return result.ok;
  };

  return {
    UpdateBundle,
    loading: mutation.loading,
    error: mutation.error,
    validationErrors: mutation.validationErrors ?? {},
    reset: mutation.reset,
  };
}
