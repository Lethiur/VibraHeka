import { CurrencyIsoCode } from "@admin/events/Domain/Enums/CurrencyIsoCode";

export interface CreateEventEntity {
    EventName: string;
    EventDescription: string;
    EventDate: string;
    Duration: number;
    EventTimezone: string;
    Price: number;
    CurrencyCode: CurrencyIsoCode;
}
