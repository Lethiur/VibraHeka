import { Result } from "neverthrow";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import { ICreateBundleUseCase } from "@catalog/Admin/Application/UseCases/CreateBundle/ICreateBundleUseCase";
import CreateBundleValidator from "@catalog/Admin/Application/Validators/CreateBundleValidator";
import { CreateBundleEntity } from "@catalog/Domain/Entities/CreateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { ICatalogRepository } from "@catalog/Domain/Repositories/ICatalogRepository";

export default class CreateBundleUseCaseImpl implements ICreateBundleUseCase {
  constructor(
    private readonly Repository: ICatalogRepository,
    private readonly Validator: CreateBundleValidator,
  ) {}

  public Execute(data: CreateBundleEntity): Promise<Result<void, CatalogErrors>> {
    const validationErrors = this.Validator.validate(data);
    if (Object.keys(validationErrors).length > 0) {
      throw new InvalidEntityError(validationErrors);
    }

    return this.Repository.CreateBundle(data);
  }
}
