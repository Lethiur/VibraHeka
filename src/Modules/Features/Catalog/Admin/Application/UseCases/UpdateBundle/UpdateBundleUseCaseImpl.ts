import { Result } from "neverthrow";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import { IUpdateBundleUseCase } from "@catalog/Admin/Application/UseCases/UpdateBundle/IUpdateBundleUseCase";
import UpdateBundleValidator from "@catalog/Admin/Application/Validators/UpdateBundleValidator";
import { UpdateBundleEntity } from "@catalog/Domain/Entities/UpdateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { ICatalogRepository } from "@catalog/Domain/Repositories/ICatalogRepository";

export default class UpdateBundleUseCaseImpl implements IUpdateBundleUseCase {
  constructor(
    private readonly Repository: ICatalogRepository,
    private readonly Validator: UpdateBundleValidator,
  ) {}

  public Execute(data: UpdateBundleEntity): Promise<Result<void, CatalogErrors>> {
    const validationErrors = this.Validator.validate(data);
    if (Object.keys(validationErrors).length > 0) {
      throw new InvalidEntityError(validationErrors);
    }

    return this.Repository.UpdateBundle(data);
  }
}
