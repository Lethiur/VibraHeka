import { Result } from "neverthrow";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export interface IToggleBundleVisibilityUseCase {
  Execute(bundleId: string, visible: boolean): Promise<Result<void, CatalogErrors>>;
}
