import { Result, ResultAsync } from "neverthrow";
import EventsDatasource from "@events/Admin/Data/Datasources/EventsDatasource";
import { CreateEventEntity } from "@events/Domain/Entities/CreateEventEntity";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { UpdateEventEntity } from "@events/Domain/Entities/UpdateEventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import { IEventsRepository } from "@events/Domain/Repositories/IEventsRepository";
import EventMapper from "@events/Admin/Data/Mappers/EventMapper";

export default class EventsRepositoryImpl implements IEventsRepository {
    constructor(
        private readonly Datasource: EventsDatasource = new EventsDatasource(),
        private readonly Mapper: EventMapper = new EventMapper()
    ) { }

    public async GetEvents(fromDate: string, toDate: string): Promise<Result<EventEntity[], EventsErrors>> {
        const result = await this.Datasource.GetEvents(this.Mapper.ToGetEventsRequest(fromDate, toDate));
        return result
            .map((response): EventEntity[] => response.events.map((dto) => this.Mapper.ToDomain(dto)))
            .mapErr((error) => this.Mapper.ToError(error, EventsErrors.LIST_FAILED));
    }

    public async CreateEvent(data: CreateEventEntity): Promise<Result<string, EventsErrors>> {
        const result = await this.Datasource.CreateEvent(this.Mapper.ToCreateRequest(data));
        return result
            .map((response) => response.id)
            .mapErr((error) => this.Mapper.ToError(error, EventsErrors.CREATE_FAILED));
    }

    public async UpdateEvent(data: UpdateEventEntity): Promise<Result<void, EventsErrors>> {
        const result = await this.Datasource.UpdateEvent(data.EventID, this.Mapper.ToUpdateRequest(data));
        return result.mapErr((error) => this.Mapper.ToError(error, EventsErrors.UPDATE_FAILED));
    }

    public async DeleteEvent(id: string): Promise<Result<void, EventsErrors>> {
        return ResultAsync.fromPromise(this.Datasource.DeleteEvent(id), () => EventsErrors.DELETE_FAILED)
            .andThen((result) => result)
            .mapErr((error) => this.Mapper.ToError(error, EventsErrors.DELETE_FAILED));
    }

    public async DeactivateEvent(id: string): Promise<Result<void, EventsErrors>> {
        return ResultAsync.fromPromise(
            this.Datasource.ChangeEventVisibility(this.Mapper.ToModifyVisibilityRequest(id, false)),
            () => EventsErrors.TOGGLE_STATUS_FAILED,
        )
            .andThen((result) => result)
            .mapErr((error) => this.Mapper.ToError(error, EventsErrors.TOGGLE_STATUS_FAILED));
    }

    public async ActivateEvent(id: string): Promise<Result<void, EventsErrors>> {
        return ResultAsync.fromPromise(
            this.Datasource.ChangeEventVisibility(this.Mapper.ToModifyVisibilityRequest(id, true)),
            () => EventsErrors.TOGGLE_STATUS_FAILED,
        )
            .andThen((result) => result)
            .mapErr((error) => this.Mapper.ToError(error, EventsErrors.TOGGLE_STATUS_FAILED));
    }
}
