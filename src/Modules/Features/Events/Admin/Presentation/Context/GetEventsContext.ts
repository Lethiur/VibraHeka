import { createContext } from "react";
import { getEventsUseCase } from "@events/Admin/Composition/EventsComposition";
import { IGetEventsUseCase } from "@events/Admin/Application/UseCases/GetEvents/IGetEventsUseCase";

const GetEventsContext = createContext<IGetEventsUseCase>(getEventsUseCase);

export default GetEventsContext;
