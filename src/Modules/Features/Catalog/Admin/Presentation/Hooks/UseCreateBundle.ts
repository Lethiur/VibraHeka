import { useCallback, useContext, useRef, useState } from "react";
import { ValidationErrors } from "fluentvalidation-ts";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import CreateBundleContext from "@catalog/Admin/Presentation/Context/CreateBundleContext";
import { CreateBundleEntity } from "@catalog/Domain/Entities/CreateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export default function UseCreateBundle() {
  const UseCase = useContext(CreateBundleContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<CatalogErrors | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationErrors<CreateBundleEntity>>({});
  const submittingRef = useRef(false);

  const reset = useCallback(() => {
    setError(null);
    setValidationErrors({});
  }, []);

  const CreateBundle = async (data: CreateBundleEntity): Promise<boolean> => {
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
        setValidationErrors(caught.fieldErrors as ValidationErrors<CreateBundleEntity>);
      } else {
        setError(CatalogErrors.GENERAL_ERROR);
      }
      return false;
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  return { CreateBundle, loading, error, validationErrors, reset };
}
