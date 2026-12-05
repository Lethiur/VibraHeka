import { CreateEventEntity } from "@events/Domain/Entities/CreateEventEntity";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { UpdateEventEntity } from "@events/Domain/Entities/UpdateEventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import { EventsApiErrors } from "@events/Admin/Data/Errors/EventsApiErrors";
import {
  CreateEventRequest,
  GetEventsRequest,
  GetEventsResponseEventsInner,
  ModifyEventVisibilityRequest,
  UpdateEventRequest,
} from "@/Generated/api/events";

export default class EventMapper {
  private readonly errorMap: Partial<Record<EventsApiErrors, EventsErrors>> = {
    [EventsApiErrors.UNAUTHORIZED]: EventsErrors.UNAUTHORIZED,
    [EventsApiErrors.NETWORK_ERROR]: EventsErrors.NETWORK_ERROR,
    [EventsApiErrors.INVALID_FORM]: EventsErrors.CREATE_FAILED,
    [EventsApiErrors.UNKNOWN_ERROR]: EventsErrors.GENERAL_ERROR,
    [EventsApiErrors.NOT_FOUND]: EventsErrors.NOT_FOUND,
    [EventsApiErrors.EVENT_NOT_FOUND]: EventsErrors.NOT_FOUND,
    [EventsApiErrors.INVALID_EVENT_ID]: EventsErrors.UPDATE_FAILED,
    [EventsApiErrors.FAILED_TO_UPDATE_EVENT_MEETING]: EventsErrors.ZOOM_UPDATE_FAILED,
    [EventsApiErrors.INVALID_EVENT_NAME]: EventsErrors.INVALID_NAME,
    [EventsApiErrors.INVALID_EVENT_DESCRIPTION]: EventsErrors.INVALID_DESCRIPTION,
    [EventsApiErrors.INVALID_EVENT_DURATION]: EventsErrors.INVALID_DURATION,
    [EventsApiErrors.INVALID_EVENT_TIMEZONE]: EventsErrors.INVALID_TIMEZONE,
    [EventsApiErrors.INVALID_EVENT_DATE]: EventsErrors.INVALID_DATE,
    [EventsApiErrors.EVENT_PERSISTENCE_FAILED]: EventsErrors.PERSISTENCE_FAILED,
    [EventsApiErrors.EVENT_QUERY_FAILED]: EventsErrors.LIST_FAILED,
    [EventsApiErrors.EVENT_UPDATE_FAILED]: EventsErrors.UPDATE_FAILED,
    [EventsApiErrors.EVENT_DELETE_FAILED]: EventsErrors.DELETE_FAILED,
    [EventsApiErrors.CATALOG_NOT_FOUND]: EventsErrors.NOT_FOUND,
    [EventsApiErrors.CATALOG_UPDATE_FAILED]: EventsErrors.UPDATE_FAILED,
  };

  public ToDomain(dto: GetEventsResponseEventsInner): EventEntity {
    return {
      EventID: dto.id ?? "",
      EventName: dto.name ?? "",
      EventDescription: dto.description ?? "",
      EventDateUtc: dto.startDate ?? "",
      Duration: dto.duration ?? 0,
      EventTimezone: dto.timezone ?? "",
      IsActive: dto.isActive ?? false,
    };
  }

  public ToGetEventsRequest(fromDate: string, toDate: string): GetEventsRequest {
    return {
      from: fromDate,
      to: toDate,
    };
  }

  public ToCreateRequest(entity: CreateEventEntity): CreateEventRequest {
    return {
      name: entity.EventName,
      description: entity.EventDescription,
      startDate: entity.EventDate,
      duration: entity.Duration,
      timezone: entity.EventTimezone,
      price: entity.Price,
      currencyCode: entity.CurrencyCode,
    };
  }

  public ToUpdateRequest(entity: UpdateEventEntity): UpdateEventRequest {
    return {
      name: entity.EventName,
      description: entity.EventDescription,
      startDate: entity.EventDate,
      duration: entity.Duration,
      timezone: entity.EventTimezone,
    };
  }

  public ToModifyVisibilityRequest(
    eventId: string,
    visible: boolean
  ): ModifyEventVisibilityRequest {
    return {
      eventId,
      visible,
    };
  }

  public ToError(code: string, fallback: EventsErrors): EventsErrors {
    return this.errorMap[code as EventsApiErrors] ?? fallback;
  }
}
