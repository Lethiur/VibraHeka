import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@recordings/Domain/Enums/RecordingType";

export default interface CreateRecordingRequest {

    name : string;
    description : string;
    type : RecordingType;
    tier: RecordingTier;
    price: number;
    currencyCode: string;
}