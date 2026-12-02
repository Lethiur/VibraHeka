import { Result } from "neverthrow";
import { ICreatePriceUseCase } from "@catalog/Admin/Application/UseCases/CreatePrice/ICreatePriceUseCase";
import { ICatalogRepository } from "@catalog/Domain/Repositories/ICatalogRepository";
import { SellableItemPriceEntity } from "@catalog/Domain/Entities/SellableItemPriceEntity";
import { CreateSellableItemPriceEntity } from "@catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

export default class CreatePriceUseCaseImpl implements ICreatePriceUseCase {
  constructor(private readonly Repository: ICatalogRepository) {}

  public async Execute(data: CreateSellableItemPriceEntity): Promise<Result<SellableItemPriceEntity, CatalogErrors>> {
    return this.Repository.CreatePrice(data);
  }
}
