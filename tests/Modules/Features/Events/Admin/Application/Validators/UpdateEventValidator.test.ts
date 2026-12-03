import UpdateEventValidator from "@events/Admin/Application/Validators/UpdateEventValidator";
import { EventsApplicationErrors } from "@events/Admin/Application/Errors/EventsApplicationErrors";
import { UpdateEventEntity } from "@events/Domain/Entities/UpdateEventEntity";

describe("UpdateEventValidator", () => {
    const validator = new UpdateEventValidator();

    const buildValidEntity = (
        overrides: Partial<UpdateEventEntity> = {}
    ): UpdateEventEntity => ({
        EventID: "33333333-3333-3333-3333-333333333333",
        EventName: "Taller de Cuencos",
        EventDescription: "Sesión en vivo de sonido terapéutico",
        EventDate: "2026-12-20T18:00:00.000Z",
        Duration: 60,
        EventTimezone: "Europe/Madrid",
        ...overrides,
    });

    it("passes validation for a valid event update entity", () => {
        expect(validator.validate(buildValidEntity())).toEqual({});
    });

    it("passes validation at boundary lengths and minimum positive duration", () => {
        expect(
            validator.validate(
                buildValidEntity({
                    EventName: "abc",
                    EventDescription: "xyz",
                    Duration: 1,
                    EventTimezone: "t".repeat(100),
                })
            )
        ).toEqual({});

        expect(
            validator.validate(
                buildValidEntity({
                    EventName: "n".repeat(200),
                    EventDescription: "d".repeat(2000),
                })
            )
        ).toEqual({});
    });

    it("fails when EventID is empty", () => {
        const errors = validator.validate(buildValidEntity({ EventID: "" }));
        expect(errors.EventID).toBeDefined();
    });

    it("fails when EventName is empty, too short, or too long", () => {
        expect(
            validator.validate(buildValidEntity({ EventName: "" })).EventName
        ).toBe(EventsApplicationErrors.NAME_REQUIRED);
        expect(
            validator.validate(buildValidEntity({ EventName: "ab" })).EventName
        ).toBe(EventsApplicationErrors.NAME_TOO_SHORT);
        expect(
            validator.validate(buildValidEntity({ EventName: "a".repeat(201) }))
                .EventName
        ).toBe(EventsApplicationErrors.NAME_TOO_LONG);
    });

    it("fails when EventDescription is empty, too short, or too long", () => {
        expect(
            validator.validate(buildValidEntity({ EventDescription: "" }))
                .EventDescription
        ).toBe(EventsApplicationErrors.DESCRIPTION_REQUIRED);
        expect(
            validator.validate(buildValidEntity({ EventDescription: "ab" }))
                .EventDescription
        ).toBe(EventsApplicationErrors.DESCRIPTION_TOO_SHORT);
        expect(
            validator.validate(
                buildValidEntity({ EventDescription: "d".repeat(2001) })
            ).EventDescription
        ).toBe(EventsApplicationErrors.DESCRIPTION_TOO_LONG);
    });

    it("fails when EventDate is empty or invalid", () => {
        expect(
            validator.validate(buildValidEntity({ EventDate: "" })).EventDate
        ).toBe(EventsApplicationErrors.DATE_REQUIRED);
        expect(
            validator.validate(buildValidEntity({ EventDate: "not-a-date" }))
                .EventDate
        ).toBe(EventsApplicationErrors.DATE_INVALID);
    });

    it("fails when Duration is zero, negative, or non-finite", () => {
        expect(
            validator.validate(buildValidEntity({ Duration: 0 })).Duration
        ).toBe(EventsApplicationErrors.DURATION_REQUIRED);
        expect(
            validator.validate(buildValidEntity({ Duration: -30 })).Duration
        ).toBe(EventsApplicationErrors.DURATION_REQUIRED);
        expect(
            validator.validate(buildValidEntity({ Duration: Number.NaN }))
                .Duration
        ).toBe(EventsApplicationErrors.DURATION_REQUIRED);
    });

    it("fails when EventTimezone is empty or exceeds 100 chars", () => {
        expect(
            validator.validate(buildValidEntity({ EventTimezone: "" }))
                .EventTimezone
        ).toBe(EventsApplicationErrors.TIMEZONE_REQUIRED);
        expect(
            validator.validate(
                buildValidEntity({ EventTimezone: "z".repeat(101) })
            ).EventTimezone
        ).toBe(EventsApplicationErrors.TIMEZONE_TOO_LONG);
    });
});
