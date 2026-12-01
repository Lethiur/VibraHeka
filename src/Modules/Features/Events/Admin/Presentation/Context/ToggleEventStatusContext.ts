import { createContext } from "react";
import { toggleEventStatusUseCase } from "@events/Admin/Composition/EventsComposition";
import { IToggleEventStatusUseCase } from "@events/Admin/Application/UseCases/ToggleEventStatus/IToggleEventStatusUseCase";

const ToggleEventStatusContext = createContext<IToggleEventStatusUseCase>(toggleEventStatusUseCase);

export default ToggleEventStatusContext;
