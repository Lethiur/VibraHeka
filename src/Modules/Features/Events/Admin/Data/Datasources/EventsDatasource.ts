import BackendDatasource from "@core/Data/Datasources/BackendDatasource";
import { Result } from "neverthrow";
import {
    AdminEventsApi,
    Configuration,
    CreateEventRequest,
    CreateEventResponse,
    GetEventsRequest,
    GetEventsResponse,
    ModifyEventVisibilityRequest,
    UpdateEventRequest,
} from "@/Generated/api/events";
import { BASE_PATH } from "@/Generated/api/events/base.ts";
import { STORAGE_KEYS } from "@core/Infrastructure/Storage/StorageKeys.ts";

export default class EventsDatasource extends BackendDatasource {
    private readonly Api: AdminEventsApi;

    constructor() {
        super();
        const config = new Configuration({
            accessToken: () => this.StorageService.getString(STORAGE_KEYS.AUTH_TOKEN) || "",
        });
        this.Api = new AdminEventsApi(config, BASE_PATH, this.AxiosInstance);
    }

    public async GetEvents(request: GetEventsRequest): Promise<Result<GetEventsResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.getEvents(request));
    }

    public async CreateEvent(data: CreateEventRequest): Promise<Result<CreateEventResponse, string>> {
        return this.PerformAndUnwrap(() => this.Api.createEvent(data));
    }

    public async DeleteEvent(id: string): Promise<Result<void, string>> {
        return this.PerformAndUnwrap(() => this.AxiosInstance.delete<void>(`${BASE_PATH}/admin/${encodeURIComponent(id)}`));
    }

    public async ChangeEventVisibility(request: ModifyEventVisibilityRequest): Promise<Result<void, string>> {
        return this.PerformAndUnwrap(() => this.Api.changeEventVisibility(request));
    }

    public async UpdateEvent(id: string, request: UpdateEventRequest): Promise<Result<void, string>> {
        return this.PerformAndUnwrap(() => this.Api.updateEvent(id, request));
    }
}
