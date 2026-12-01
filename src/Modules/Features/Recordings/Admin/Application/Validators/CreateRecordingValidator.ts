import { Validator } from "fluentvalidation-ts";
import { CreateRecordingEntity } from "@/Modules/Features/Recordings/Domain/Entities/CreateRecordingEntity";
import { CurrencyIsoCode } from "@/Modules/Features/Recordings/Domain/Enums/CurrencyIsoCode";
import { RecordingType } from "@/Modules/Features/Recordings/Domain/Enums/RecordingType";
import { RecordingsApplicationErrors } from "@/Modules/Features/Recordings/Admin/Application/Errors/RecordingsApplicationErrors";

export default class CreateRecordingValidator extends Validator<CreateRecordingEntity> {
    constructor() {
        super();
        this.ruleFor("Name").notNull().notEmpty().withMessage(RecordingsApplicationErrors.NAME_REQUIRED);
        this.ruleFor("Description").notNull().notEmpty().withMessage(RecordingsApplicationErrors.DESCRIPTION_REQUIRED);
        this.ruleFor("Type")
            .must((value) => value === RecordingType.MEDITACION || value === RecordingType.MASTERCLASS || value === RecordingType.TALLER || value === RecordingType.CONSTELLATION)
            .withMessage(RecordingsApplicationErrors.TYPE_REQUIRED);
        this.ruleFor("File").must((value) => value instanceof File).withMessage(RecordingsApplicationErrors.FILE_REQUIRED);
        this.ruleFor("Price")
            .must((value) => value > 0)
            .withMessage(RecordingsApplicationErrors.PRICE_REQUIRED);
        this.ruleFor("CurrencyCode")
            .must((value) => Object.values(CurrencyIsoCode).includes(value))
            .withMessage(RecordingsApplicationErrors.CURRENCY_REQUIRED);
    }
}

