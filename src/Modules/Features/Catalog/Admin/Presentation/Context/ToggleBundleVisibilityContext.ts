import { createContext } from "react";
import { toggleBundleVisibilityUseCase } from "@catalog/Admin/Composition/CatalogComposition";
import { IToggleBundleVisibilityUseCase } from "@catalog/Admin/Application/UseCases/ToggleBundleVisibility/IToggleBundleVisibilityUseCase";

const ToggleBundleVisibilityContext = createContext<IToggleBundleVisibilityUseCase>(toggleBundleVisibilityUseCase);

export default ToggleBundleVisibilityContext;
