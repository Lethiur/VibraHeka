import { createContext } from "react";
import { updateBundleUseCase } from "@catalog/Admin/Composition/CatalogComposition";
import { IUpdateBundleUseCase } from "@catalog/Admin/Application/UseCases/UpdateBundle/IUpdateBundleUseCase";

const UpdateBundleContext = createContext<IUpdateBundleUseCase>(updateBundleUseCase);

export default UpdateBundleContext;
