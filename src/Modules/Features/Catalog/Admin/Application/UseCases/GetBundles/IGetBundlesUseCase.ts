import { Result } from "neverthrow";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export interface IGetBundlesUseCase {
  Execute(): Promise<Result<BundleEntity[], CatalogErrors>>;
}
