import GetEventsUseCaseImpl from "@events/Admin/Application/UseCases/GetEvents/GetEventsUseCaseImpl";
import CreateEventUseCaseImpl from "@events/Admin/Application/UseCases/CreateEvent/CreateEventUseCaseImpl";
import DeleteEventUseCaseImpl from "@events/Admin/Application/UseCases/DeleteEvent/DeleteEventUseCaseImpl";
import ToggleEventStatusUseCaseImpl from "@events/Admin/Application/UseCases/ToggleEventStatus/ToggleEventStatusUseCaseImpl";
import CreateEventValidator from "@events/Admin/Application/Validators/CreateEventValidator";
import EventsDatasource from "@events/Admin/Data/Datasources/EventsDatasource";
import EventsRepositoryImpl from "@events/Admin/Data/Repositories/EventsRepositoryImpl";
import { IGetEventsUseCase } from "@events/Admin/Application/UseCases/GetEvents/IGetEventsUseCase";
import { ICreateEventUseCase } from "@events/Admin/Application/UseCases/CreateEvent/ICreateEventUseCase";
import { IDeleteEventUseCase } from "@events/Admin/Application/UseCases/DeleteEvent/IDeleteEventUseCase";
import { IToggleEventStatusUseCase } from "@events/Admin/Application/UseCases/ToggleEventStatus/IToggleEventStatusUseCase";
import { IEventsRepository } from "@events/Domain/Repositories/IEventsRepository";

const datasource: EventsDatasource = new EventsDatasource();
const repository: IEventsRepository = new EventsRepositoryImpl(datasource);
const validator: CreateEventValidator = new CreateEventValidator();

export const getEventsUseCase: IGetEventsUseCase = new GetEventsUseCaseImpl(repository);
export const createEventUseCase: ICreateEventUseCase = new CreateEventUseCaseImpl(repository, validator);
export const deleteEventUseCase: IDeleteEventUseCase = new DeleteEventUseCaseImpl(repository);
export const toggleEventStatusUseCase: IToggleEventStatusUseCase = new ToggleEventStatusUseCaseImpl(repository);
