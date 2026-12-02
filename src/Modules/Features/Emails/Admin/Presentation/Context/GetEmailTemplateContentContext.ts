import { createContext } from "react";
import { IGetEmailTemplateContentUseCase } from "@emails/Admin/Application/UseCases/GetEmailTemplateContent/IGetEmailTemplateContentUseCase";
import getTemplateContentUseCase from "@emails/Admin/Composition/GetTemplateContentComposition";


export const GetEmailTemplateContentContext = createContext<IGetEmailTemplateContentUseCase>(getTemplateContentUseCase);