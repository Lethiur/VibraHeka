import { createContext } from "react";
import { createPriceUseCase } from "@catalog/Admin/Composition/CatalogComposition";
import { ICreatePriceUseCase } from "@catalog/Admin/Application/UseCases/CreatePrice/ICreatePriceUseCase";

const CreatePriceContext = createContext<ICreatePriceUseCase>(createPriceUseCase);

export default CreatePriceContext;
