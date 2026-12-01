import { Result } from "neverthrow";
import { ITogglePriceActiveUseCase } from "@catalog/Admin/Application/UseCases/TogglePriceActive/ITogglePriceActiveUseCase";
import { ICatalogRepository } from "@catalog/Domain/Repositories/ICatalogRepository";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export default class TogglePriceActiveUseCaseImpl implements ITogglePriceActiveUseCase {
  constructor(private readonly Repository: ICatalogRepository) {}

  public async Execute(priceId: string, productId: string): Promise<Result<void, CatalogErrors>> {
    return this.Repository.TogglePriceActive(priceId, productId);
  }
}
