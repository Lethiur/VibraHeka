import { CreateEventEntity } from "@admin/events/Domain/Entities/CreateEventEntity";
import { EventEntity } from "@admin/events/Domain/Entities/EventEntity";
import { EventsErrors } from "@admin/events/Domain/Errors/EventsErrors";
import { EventsApiErrors } from "@admin/events/Data/Errors/EventsApiErrors";
import {
  CreateEventRequest,
  GetEventsRequest,
  GetEventsResponseEventsInner,
  ModifyEventVisibilityRequest,
} from "@/Generated/api/events";

export default class EventMapper {
  private readonly errorMap: Partial<Record<EventsApiErrors, EventsErrors>> = {
    [EventsApiErrors.UNAUTHORIZED]: EventsErrors.UNAUTHORIZED,
    [EventsApiErrors.NETWORK_ERROR]: EventsErrors.NETWORK_ERROR,
    [EventsApiErrors.INVALID_FORM]: EventsErrors.CREATE_FAILED,
    [EventsApiErrors.UNKNOWN_ERROR]: EventsErrors.GENERAL_ERROR,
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
