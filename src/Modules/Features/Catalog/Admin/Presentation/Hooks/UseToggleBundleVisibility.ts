import { useCallback, useContext, useRef, useState } from "react";
import ToggleBundleVisibilityContext from "@catalog/Admin/Presentation/Context/ToggleBundleVisibilityContext";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export default function UseToggleBundleVisibility() {
  const UseCase = useContext(ToggleBundleVisibilityContext);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<CatalogErrors | null>(null);
  const submittingRef = useRef(false);

  const reset = useCallback(() => {
    setError(null);
  }, []);

  const ToggleBundleVisibility = async (bundleId: string, visible: boolean): Promise<boolean> => {
    if (loading || submittingRef.current) {
      return false;
    }

    submittingRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const result = await UseCase.Execute(bundleId, visible);
      if (result.isErr()) {
        setError(result.error);
        return false;
      }
      return true;
    } catch {
      setError(CatalogErrors.TOGGLE_BUNDLE_FAILED);
      return false;
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  return { ToggleBundleVisibility, loading, error, reset };
}
