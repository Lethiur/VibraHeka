import { RecordingType } from "../Enums/RecordingType";
import { RecordingTier } from "../Enums/RecordingTier";
import { CurrencyIsoCode } from "../Enums/CurrencyIsoCode";

export interface CreateRecordingEntity {
    Name: string;
    Description: string;
    Type: RecordingType;
    Tier: RecordingTier;
    File: File | null;
    Price: number;
    CurrencyCode: CurrencyIsoCode;
}
