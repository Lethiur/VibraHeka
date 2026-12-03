import { RecordingTier } from "../Enums/RecordingTier";
import { RecordingType } from "../Enums/RecordingType";

export interface UpdateRecordingEntity {
    Id: string;
    Name: string;
    Description: string;
    Type: RecordingType;
    Tier: RecordingTier;
}
