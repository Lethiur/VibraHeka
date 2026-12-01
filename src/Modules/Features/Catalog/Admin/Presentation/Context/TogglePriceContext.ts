import { createContext } from "react";
import { togglePriceActiveUseCase } from "@catalog/Admin/Composition/CatalogComposition";
import { ITogglePriceActiveUseCase } from "@catalog/Admin/Application/UseCases/TogglePriceActive/ITogglePriceActiveUseCase";

const TogglePriceContext = createContext<ITogglePriceActiveUseCase>(togglePriceActiveUseCase);

export default TogglePriceContext;
