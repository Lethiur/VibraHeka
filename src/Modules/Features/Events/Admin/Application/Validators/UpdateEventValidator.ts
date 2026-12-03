import { Validator } from "fluentvalidation-ts";
import { EventsApplicationErrors } from "@events/Admin/Application/Errors/EventsApplicationErrors";
import { UpdateEventEntity } from "@events/Domain/Entities/UpdateEventEntity";

export default class UpdateEventValidator extends Validator<UpdateEventEntity> {
    constructor() {
        super();
        this.ruleFor("EventID").notNull().notEmpty();

        this.ruleFor("EventName")
            .notNull()
            .notEmpty()
            .withMessage(EventsApplicationErrors.NAME_REQUIRED)
            .minLength(3)
            .withMessage(EventsApplicationErrors.NAME_TOO_SHORT)
            .maxLength(200)
            .withMessage(EventsApplicationErrors.NAME_TOO_LONG);

        this.ruleFor("EventDescription")
            .notNull()
            .notEmpty()
            .withMessage(EventsApplicationErrors.DESCRIPTION_REQUIRED)
            .minLength(3)
            .withMessage(EventsApplicationErrors.DESCRIPTION_TOO_SHORT)
            .maxLength(2000)
            .withMessage(EventsApplicationErrors.DESCRIPTION_TOO_LONG);

        this.ruleFor("EventDate")
            .notNull()
            .notEmpty()
            .withMessage(EventsApplicationErrors.DATE_REQUIRED)
            .must((value) => !Number.isNaN(new Date(value).getTime()))
            .withMessage(EventsApplicationErrors.DATE_INVALID);

        this.ruleFor("Duration")
            .must((value) => Number.isFinite(value) && value > 0)
            .withMessage(EventsApplicationErrors.DURATION_REQUIRED);

        this.ruleFor("EventTimezone")
            .notNull()
            .notEmpty()
            .withMessage(EventsApplicationErrors.TIMEZONE_REQUIRED)
            .maxLength(100)
            .withMessage(EventsApplicationErrors.TIMEZONE_TOO_LONG);
    }
}
