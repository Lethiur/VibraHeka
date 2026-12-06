import { useContext } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import CreateBundleContext from "@catalog/Admin/Presentation/Context/CreateBundleContext";
import { BUNDLES_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetBundles";
import { CreateBundleEntity } from "@catalog/Domain/Entities/CreateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export default function UseCreateBundle() {
  const UseCase = useContext(CreateBundleContext);
  const mutation = GenericUseMutation<void, CatalogErrors, CreateBundleEntity>(
    ["catalog", "createBundle"],
    (data) => UseCase.Execute(data),
    {
      fallbackError: CatalogErrors.GENERAL_ERROR,
      invalidateQueryKeys: [BUNDLES_QUERY_KEY],
    },
  );

  const CreateBundle = async (data: CreateBundleEntity): Promise<boolean> => {
    const result = await mutation.executeResult(data);
    return result.ok;
  };

  return {
    CreateBundle,
    loading: mutation.loading,
    error: mutation.error,
    validationErrors: mutation.validationErrors ?? {},
    reset: mutation.reset,
  };
}
