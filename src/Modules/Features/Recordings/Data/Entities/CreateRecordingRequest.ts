import { RecordingTier } from "@/Modules/Features/Recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@/Modules/Features/Recordings/Domain/Enums/RecordingType";

export default interface CreateRecordingRequest {

    name : string;
    description : string;
    type : RecordingType;
    tier: RecordingTier;
    price: number;
    currencyCode: string;
}