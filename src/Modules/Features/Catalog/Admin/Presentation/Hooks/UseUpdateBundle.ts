import { useCallback, useContext, useRef, useState } from "react";
import { ValidationErrors } from "fluentvalidation-ts";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import UpdateBundleContext from "@catalog/Admin/Presentation/Context/UpdateBundleContext";
import { UpdateBundleEntity } from "@catalog/Domain/Entities/UpdateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export default function UseUpdateBundle() {
  const UseCase = useContext(UpdateBundleContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<CatalogErrors | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors<UpdateBundleEntity>>({});
  const submittingRef = useRef(false);

  const reset = useCallback(() => {
    setError(null);
    setValidationErrors({});
  }, []);

  const UpdateBundle = async (data: UpdateBundleEntity): Promise<boolean> => {
    if (loading || submittingRef.current) {
      return false;
    }

    submittingRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const result = await UseCase.Execute(data);
      setValidationErrors({});
      if (result.isErr()) {
        setError(result.error);
        return false;
      }
      return true;
    } catch (caught: unknown) {
      if (caught instanceof InvalidEntityError) {
        setValidationErrors(caught.fieldErrors as ValidationErrors<UpdateBundleEntity>);
      } else {
        setError(CatalogErrors.GENERAL_ERROR);
      }
      return false;
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  return { UpdateBundle, loading, error, validationErrors, reset, Reset: reset };
}
