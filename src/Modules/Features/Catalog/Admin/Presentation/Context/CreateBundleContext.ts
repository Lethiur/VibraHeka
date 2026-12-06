import { createContext } from "react";
import { createBundleUseCase } from "@catalog/Admin/Composition/CatalogComposition";
import { ICreateBundleUseCase } from "@catalog/Admin/Application/UseCases/CreateBundle/ICreateBundleUseCase";

const CreateBundleContext = createContext<ICreateBundleUseCase>(createBundleUseCase);

export default CreateBundleContext;
