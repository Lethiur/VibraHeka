import { Result } from "neverthrow";
import { IToggleBundleVisibilityUseCase } from "@catalog/Admin/Application/UseCases/ToggleBundleVisibility/IToggleBundleVisibilityUseCase";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { ICatalogRepository } from "@catalog/Domain/Repositories/ICatalogRepository";

export default class ToggleBundleVisibilityUseCaseImpl implements IToggleBundleVisibilityUseCase {
  constructor(private readonly Repository: ICatalogRepository) {}

  public Execute(bundleId: string, visible: boolean): Promise<Result<void, CatalogErrors>> {
    return this.Repository.ToggleBundleVisibility(bundleId, visible);
  }
}
