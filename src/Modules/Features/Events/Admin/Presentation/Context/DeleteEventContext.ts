import { createContext } from "react";
import { deleteEventUseCase } from "@events/Admin/Composition/EventsComposition";
import { IDeleteEventUseCase } from "@events/Admin/Application/UseCases/DeleteEvent/IDeleteEventUseCase";

const DeleteEventContext = createContext<IDeleteEventUseCase>(deleteEventUseCase);

export default DeleteEventContext;
