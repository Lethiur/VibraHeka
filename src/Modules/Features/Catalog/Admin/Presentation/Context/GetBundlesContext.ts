import { createContext } from "react";
import { getBundlesUseCase } from "@catalog/Admin/Composition/CatalogComposition";
import { IGetBundlesUseCase } from "@catalog/Admin/Application/UseCases/GetBundles/IGetBundlesUseCase";

const GetBundlesContext = createContext<IGetBundlesUseCase>(getBundlesUseCase);

export default GetBundlesContext;
