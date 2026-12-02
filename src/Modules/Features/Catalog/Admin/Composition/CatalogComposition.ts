import CatalogDatasource from "@catalog/Admin/Data/Datasources/CatalogDatasource";
import CatalogRepositoryImpl from "@catalog/Admin/Data/Repositories/CatalogRepositoryImpl";
import GetSellableItemUseCaseImpl from "@catalog/Admin/Application/UseCases/GetSellableItem/GetSellableItemUseCaseImpl";
import CreatePriceUseCaseImpl from "@catalog/Admin/Application/UseCases/CreatePrice/CreatePriceUseCaseImpl";
import TogglePriceActiveUseCaseImpl from "@catalog/Admin/Application/UseCases/TogglePriceActive/TogglePriceActiveUseCaseImpl";
import { IGetSellableItemUseCase } from "@catalog/Admin/Application/UseCases/GetSellableItem/IGetSellableItemUseCase";
import { ICreatePriceUseCase } from "@catalog/Admin/Application/UseCases/CreatePrice/ICreatePriceUseCase";
import { ITogglePriceActiveUseCase } from "@catalog/Admin/Application/UseCases/TogglePriceActive/ITogglePriceActiveUseCase";
import { ICatalogRepository } from "@catalog/Domain/Repositories/ICatalogRepository";

const datasource: CatalogDatasource = new CatalogDatasource();
const repository: ICatalogRepository = new CatalogRepositoryImpl(datasource);

export const getSellableItemUseCase: IGetSellableItemUseCase = new GetSellableItemUseCaseImpl(repository);
export const createPriceUseCase: ICreatePriceUseCase = new CreatePriceUseCaseImpl(repository);
export const togglePriceActiveUseCase: ITogglePriceActiveUseCase = new TogglePriceActiveUseCaseImpl(repository);
