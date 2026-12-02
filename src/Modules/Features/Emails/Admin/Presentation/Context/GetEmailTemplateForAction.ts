import { Context, createContext } from "react";
import GetTemplatesForActionUseCase from "@emails/Admin/Composition/GetEmailTemplatesForActionComposition";
import { IGetTemplatesForActionUseCase } from "@emails/Admin/Application/UseCases/GetTemplatesForAction/IGetTemplatesForActionUseCase";


export const GetEmailTemplateForActionContext: Context<IGetTemplatesForActionUseCase> = createContext<IGetTemplatesForActionUseCase>(GetTemplatesForActionUseCase);