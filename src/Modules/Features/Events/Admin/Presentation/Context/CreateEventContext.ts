import { createContext } from "react";
import { createEventUseCase } from "@events/Admin/Composition/EventsComposition";
import { ICreateEventUseCase } from "@events/Admin/Application/UseCases/CreateEvent/ICreateEventUseCase";

const CreateEventContext = createContext<ICreateEventUseCase>(createEventUseCase);

export default CreateEventContext;
