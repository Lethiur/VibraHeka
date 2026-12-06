import CatalogDatasource from "@catalog/Admin/Data/Datasources/CatalogDatasource";
import CatalogRepositoryImpl from "@catalog/Admin/Data/Repositories/CatalogRepositoryImpl";
import GetSellableItemUseCaseImpl from "@catalog/Admin/Application/UseCases/GetSellableItem/GetSellableItemUseCaseImpl";
import CreatePriceUseCaseImpl from "@catalog/Admin/Application/UseCases/CreatePrice/CreatePriceUseCaseImpl";
import TogglePriceActiveUseCaseImpl from "@catalog/Admin/Application/UseCases/TogglePriceActive/TogglePriceActiveUseCaseImpl";
import { IGetSellableItemUseCase } from "@catalog/Admin/Application/UseCases/GetSellableItem/IGetSellableItemUseCase";
import { ICreatePriceUseCase } from "@catalog/Admin/Application/UseCases/CreatePrice/ICreatePriceUseCase";
import { ITogglePriceActiveUseCase } from "@catalog/Admin/Application/UseCases/TogglePriceActive/ITogglePriceActiveUseCase";
import { ICatalogRepository } from "@catalog/Domain/Repositories/ICatalogRepository";
import GetBundlesUseCaseImpl from "@catalog/Admin/Application/UseCases/GetBundles/GetBundlesUseCaseImpl";
import CreateBundleUseCaseImpl from "@catalog/Admin/Application/UseCases/CreateBundle/CreateBundleUseCaseImpl";
import { IGetBundlesUseCase } from "@catalog/Admin/Application/UseCases/GetBundles/IGetBundlesUseCase";
import { ICreateBundleUseCase } from "@catalog/Admin/Application/UseCases/CreateBundle/ICreateBundleUseCase";
import CreateBundleValidator from "@catalog/Admin/Application/Validators/CreateBundleValidator";

const datasource: CatalogDatasource = new CatalogDatasource();
const repository: ICatalogRepository = new CatalogRepositoryImpl(datasource);

export const getSellableItemUseCase: IGetSellableItemUseCase = new GetSellableItemUseCaseImpl(repository);
export const createPriceUseCase: ICreatePriceUseCase = new CreatePriceUseCaseImpl(repository);
export const togglePriceActiveUseCase: ITogglePriceActiveUseCase = new TogglePriceActiveUseCaseImpl(repository);
export const getBundlesUseCase: IGetBundlesUseCase = new GetBundlesUseCaseImpl(repository);
export const createBundleUseCase: ICreateBundleUseCase = new CreateBundleUseCaseImpl(repository, new CreateBundleValidator());
