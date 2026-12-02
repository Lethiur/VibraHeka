import {GetTherapistUseCase} from "@therapist/Admin/Composition/TherapistComposition";
import {IGetTherapistsUseCase} from "@therapist/Admin/Application/UseCases/GetTherapist/IGetTherapistsUseCase";
import {Context, createContext} from "react";


export const GetTherapistUseCaseContext : Context<IGetTherapistsUseCase> = createContext<IGetTherapistsUseCase>(GetTherapistUseCase);