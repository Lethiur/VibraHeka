import { EventsApiErrors } from "@events/Admin/Data/Errors/EventsApiErrors";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

export const API_ERROR_MAP: Partial<Record<EventsApiErrors, EventsErrors>> = {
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
