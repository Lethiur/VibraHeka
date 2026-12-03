import { Validator } from "fluentvalidation-ts";
import { UpdateRecordingEntity } from "@recordings/Domain/Entities/UpdateRecordingEntity";
import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@recordings/Domain/Enums/RecordingType";
import { RecordingsApplicationErrors } from "@recordings/Admin/Application/Errors/RecordingsApplicationErrors";

export default class UpdateRecordingValidator extends Validator<UpdateRecordingEntity> {
    constructor() {
        super();
        this.ruleFor("Id").notNull().notEmpty();

        this.ruleFor("Name")
            .notNull()
            .notEmpty()
            .withMessage(RecordingsApplicationErrors.NAME_REQUIRED)
            .minLength(3)
            .withMessage(RecordingsApplicationErrors.NAME_TOO_SHORT)
            .maxLength(200)
            .withMessage(RecordingsApplicationErrors.NAME_TOO_LONG);

        this.ruleFor("Description")
            .notNull()
            .notEmpty()
            .withMessage(RecordingsApplicationErrors.DESCRIPTION_REQUIRED)
            .minLength(3)
            .withMessage(RecordingsApplicationErrors.DESCRIPTION_TOO_SHORT)
            .maxLength(2000)
            .withMessage(RecordingsApplicationErrors.DESCRIPTION_TOO_LONG);

        this.ruleFor("Type")
            .must((value) => Object.values(RecordingType).includes(value))
            .withMessage(RecordingsApplicationErrors.TYPE_REQUIRED);

        this.ruleFor("Tier")
            .must((value) => Object.values(RecordingTier).includes(value))
            .withMessage(RecordingsApplicationErrors.TIER_REQUIRED);
    }
}
