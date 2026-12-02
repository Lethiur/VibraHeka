import CreateTemplateSkeletonUseCase from "@emails/Admin/Composition/CreateTemplateSkeletonComposition";
import { createContext } from "react";
import { ICreateTemplateSkeletonUseCase } from "@emails/Admin/Application/UseCases/CreateTemplateEskeleton/ICreateTemplateSkeletonUseCase";


export const CreateTemplateSkeletonContext = createContext<ICreateTemplateSkeletonUseCase>(CreateTemplateSkeletonUseCase);