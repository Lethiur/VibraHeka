import { createContext } from "react";
import { getSellableItemUseCase } from "@catalog/Admin/Composition/CatalogComposition";
import { IGetSellableItemUseCase } from "@catalog/Admin/Application/UseCases/GetSellableItem/IGetSellableItemUseCase";

const GetSellableItemContext = createContext<IGetSellableItemUseCase>(getSellableItemUseCase);

export default GetSellableItemContext;
