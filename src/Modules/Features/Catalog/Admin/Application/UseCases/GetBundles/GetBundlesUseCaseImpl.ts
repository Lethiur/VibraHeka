import { Result } from "neverthrow";
import { IGetBundlesUseCase } from "@catalog/Admin/Application/UseCases/GetBundles/IGetBundlesUseCase";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { ICatalogRepository } from "@catalog/Domain/Repositories/ICatalogRepository";

export default class GetBundlesUseCaseImpl implements IGetBundlesUseCase {
  constructor(private readonly Repository: ICatalogRepository) {}

  public Execute(): Promise<Result<BundleEntity[], CatalogErrors>> {
    return this.Repository.GetBundles();
  }
}
