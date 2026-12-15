import { createContext } from "react";
import { deleteBundleUseCase } from "@catalog/Admin/Composition/CatalogComposition";
import { IDeleteBundleUseCase } from "@catalog/Admin/Application/UseCases/DeleteBundle/IDeleteBundleUseCase";

const DeleteBundleContext = createContext<IDeleteBundleUseCase>(deleteBundleUseCase);

export default DeleteBundleContext;
