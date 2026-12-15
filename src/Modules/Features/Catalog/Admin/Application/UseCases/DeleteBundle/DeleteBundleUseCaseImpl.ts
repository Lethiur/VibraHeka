import { Result } from "neverthrow";
import { IDeleteBundleUseCase } from "@catalog/Admin/Application/UseCases/DeleteBundle/IDeleteBundleUseCase";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { ICatalogRepository } from "@catalog/Domain/Repositories/ICatalogRepository";

export default class DeleteBundleUseCaseImpl implements IDeleteBundleUseCase {
  constructor(private readonly Repository: ICatalogRepository) {}

  public Execute(bundleId: string): Promise<Result<void, CatalogErrors>> {
    return this.Repository.DeleteBundle(bundleId);
  }
}
