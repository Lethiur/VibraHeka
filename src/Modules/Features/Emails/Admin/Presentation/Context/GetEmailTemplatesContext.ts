import { createContext } from "react";
import GetAllTemplatesUseCase from "@emails/Admin/Composition/GetEmailTemplatesComposition";
import { IGetAllTemplatesUseCase } from "@emails/Admin/Application/UseCases/GetAllTemplates/IGetAllTemplatesUseCase";


export const GetEmailTemplatsContext = createContext<IGetAllTemplatesUseCase>(GetAllTemplatesUseCase);