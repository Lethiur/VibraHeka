import { CreateEventEntity } from "@events/Domain/Entities/CreateEventEntity";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { UpdateEventEntity } from "@events/Domain/Entities/UpdateEventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import { parseErrorCode } from "@core/Domain/Errors/ParseErrorCode";
import {
  CreateEventRequest,
  GetEventsRequest,
  GetEventsResponseEventsInner,
  ModifyEventVisibilityRequest,
  UpdateEventRequest,
} from "@/Generated/api/events";

export default class EventMapper {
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
    return parseErrorCode(EventsErrors, code, fallback);
  }
}
