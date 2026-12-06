import { Result } from "neverthrow";
import { UpdateBundleEntity } from "@catalog/Domain/Entities/UpdateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export interface IUpdateBundleUseCase {
  Execute(data: UpdateBundleEntity): Promise<Result<void, CatalogErrors>>;
}
