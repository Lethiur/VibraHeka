import { Result } from "neverthrow";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export interface IDeleteBundleUseCase {
  Execute(bundleId: string): Promise<Result<void, CatalogErrors>>;
}
