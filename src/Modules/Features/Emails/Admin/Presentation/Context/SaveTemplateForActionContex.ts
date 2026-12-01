import { createContext } from "react";
import SaveTemplateForActionUseCase from "@emails/Admin/Composition/SaveTemplateForActionComposition";
import ISaveTemplateForActionUseCase from "@emails/Admin/Application/UseCases/SaveTemplateForAction/ISaveTemplateForActionUseCase";


export const SaveTemplateForActionContext = createContext<ISaveTemplateForActionUseCase>(SaveTemplateForActionUseCase);