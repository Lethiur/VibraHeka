import GetEventsUseCaseImpl from "@events/Admin/Application/UseCases/GetEvents/GetEventsUseCaseImpl";
import CreateEventUseCaseImpl from "@events/Admin/Application/UseCases/CreateEvent/CreateEventUseCaseImpl";
import DeleteEventUseCaseImpl from "@events/Admin/Application/UseCases/DeleteEvent/DeleteEventUseCaseImpl";
import ToggleEventStatusUseCaseImpl from "@events/Admin/Application/UseCases/ToggleEventStatus/ToggleEventStatusUseCaseImpl";
import UpdateEventUseCaseImpl from "@events/Admin/Application/UseCases/UpdateEvent/UpdateEventUseCaseImpl";
import CreateEventValidator from "@events/Admin/Application/Validators/CreateEventValidator";
import UpdateEventValidator from "@events/Admin/Application/Validators/UpdateEventValidator";
import EventsDatasource from "@events/Admin/Data/Datasources/EventsDatasource";
import EventsRepositoryImpl from "@events/Admin/Data/Repositories/EventsRepositoryImpl";
import { IGetEventsUseCase } from "@events/Admin/Application/UseCases/GetEvents/IGetEventsUseCase";
import { ICreateEventUseCase } from "@events/Admin/Application/UseCases/CreateEvent/ICreateEventUseCase";
import { IDeleteEventUseCase } from "@events/Admin/Application/UseCases/DeleteEvent/IDeleteEventUseCase";
import { IToggleEventStatusUseCase } from "@events/Admin/Application/UseCases/ToggleEventStatus/IToggleEventStatusUseCase";
import { IUpdateEventUseCase } from "@events/Admin/Application/UseCases/UpdateEvent/IUpdateEventUseCase";
import { IEventsRepository } from "@events/Domain/Repositories/IEventsRepository";

const datasource: EventsDatasource = new EventsDatasource();
const repository: IEventsRepository = new EventsRepositoryImpl(datasource);
const validator: CreateEventValidator = new CreateEventValidator();
const updateValidator: UpdateEventValidator = new UpdateEventValidator();

export const getEventsUseCase: IGetEventsUseCase = new GetEventsUseCaseImpl(repository);
export const createEventUseCase: ICreateEventUseCase = new CreateEventUseCaseImpl(repository, validator);
export const updateEventUseCase: IUpdateEventUseCase = new UpdateEventUseCaseImpl(repository, updateValidator);
export const deleteEventUseCase: IDeleteEventUseCase = new DeleteEventUseCaseImpl(repository);
export const toggleEventStatusUseCase: IToggleEventStatusUseCase = new ToggleEventStatusUseCaseImpl(repository);
