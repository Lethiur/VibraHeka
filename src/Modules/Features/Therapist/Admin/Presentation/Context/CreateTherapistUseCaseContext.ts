import {IAddTherapistUseCase} from "@therapist/Admin/Application/UseCases/AddTherapist/IAddTherapistUseCase";
import { createContext } from "react";
import {AddTherapistUseCase} from "@therapist/Admin/Composition/TherapistComposition";

export const CreateTherapistUseCaseContext = createContext<IAddTherapistUseCase>(AddTherapistUseCase);
