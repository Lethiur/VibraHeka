import IChangeTemplateContentUseCase from "@emails/Admin/Application/UseCases/ChangeTemplateContent/IChangeTemplateContentUseCase";
import changeTemplateContentUseCase from "@emails/Admin/Composition/ChangeTemplateContentComposition";

import { createContext } from "react";

export const ChangeTemplateContentContext = createContext<IChangeTemplateContentUseCase>(changeTemplateContentUseCase);