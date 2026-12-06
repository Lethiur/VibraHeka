import { Result } from "neverthrow";
import { CreateBundleEntity } from "@catalog/Domain/Entities/CreateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export interface ICreateBundleUseCase {
  Execute(data: CreateBundleEntity): Promise<Result<void, CatalogErrors>>;
}
