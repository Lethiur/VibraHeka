import { createContext } from "react";
import { IUpdateEventUseCase } from "@events/Admin/Application/UseCases/UpdateEvent/IUpdateEventUseCase";
import { updateEventUseCase } from "@events/Admin/Composition/EventsComposition";

const UpdateEventContext = createContext<IUpdateEventUseCase>(updateEventUseCase);

export default UpdateEventContext;
