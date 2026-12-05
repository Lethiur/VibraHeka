import EventMapper from "@events/Admin/Data/Mappers/EventMapper";
import { EventsApiErrors } from "@events/Admin/Data/Errors/EventsApiErrors";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import { es } from "@core/i18n/locales/es";

describe("EventMapper", () => {
    const mapper = new EventMapper();

    describe("ToUpdateRequest", () => {
        it("maps UpdateEventEntity to UpdateEventRequest", () => {
            const request = mapper.ToUpdateRequest({
                EventID: "ev-1",
                EventName: "Encuentro de Meditación",
                EventDescription: "Práctica guiada en directo",
                EventDate: "2026-12-15T19:30:00.000Z",
                Duration: 90,
                EventTimezone: "Europe/Madrid",
            });

            expect(request).toEqual({
                name: "Encuentro de Meditación",
                description: "Práctica guiada en directo",
                startDate: "2026-12-15T19:30:00.000Z",
                duration: 90,
                timezone: "Europe/Madrid",
            });
        });
    });

    describe("ToError", () => {
        it("maps EV-005 to EventsErrors.ZOOM_UPDATE_FAILED", () => {
            expect(
                mapper.ToError(
                    EventsApiErrors.FAILED_TO_UPDATE_EVENT_MEETING,
                    EventsErrors.GENERAL_ERROR
                )
            ).toBe(EventsErrors.ZOOM_UPDATE_FAILED);
            expect(mapper.ToError("EV-005", EventsErrors.GENERAL_ERROR)).toBe(
                EventsErrors.ZOOM_UPDATE_FAILED
            );
        });

        it("maps CAT-016 to EventsErrors.UPDATE_FAILED", () => {
            expect(
                mapper.ToError(
                    EventsApiErrors.CATALOG_UPDATE_FAILED,
                    EventsErrors.GENERAL_ERROR
                )
            ).toBe(EventsErrors.UPDATE_FAILED);
            expect(mapper.ToError("CAT-016", EventsErrors.GENERAL_ERROR)).toBe(
                EventsErrors.UPDATE_FAILED
            );
        });

        it("maps EV-001 and CAT-001 to EventsErrors.NOT_FOUND", () => {
            expect(mapper.ToError("EV-001", EventsErrors.GENERAL_ERROR)).toBe(
                EventsErrors.NOT_FOUND
            );
            expect(mapper.ToError("CAT-001", EventsErrors.GENERAL_ERROR)).toBe(
                EventsErrors.NOT_FOUND
            );
        });

        it.each([
            ["EV-006", EventsErrors.INVALID_NAME],
            ["EV-014", EventsErrors.PERSISTENCE_FAILED],
            ["EV-015", EventsErrors.LIST_FAILED],
            ["EV-016", EventsErrors.UPDATE_FAILED],
            ["EV-017", EventsErrors.DELETE_FAILED],
        ])("maps individual code %s and provides a Spanish message", (code, expectedError) => {
            expect(mapper.ToError(code, EventsErrors.GENERAL_ERROR)).toBe(expectedError);
            expect(es.translation.errors.events[expectedError]).toBeDefined();
        });

        it("returns fallback when code is unknown", () => {
            expect(
                mapper.ToError("UNKNOWN-CODE", EventsErrors.UPDATE_FAILED)
            ).toBe(EventsErrors.UPDATE_FAILED);
        });
    });
});
