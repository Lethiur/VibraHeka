import { RecordingType } from "../Enums/RecordingType";
import { RecordingTier } from "../Enums/RecordingTier";

export interface RecordingEntity {
    Id: string;
    Name: string;
    Description: string;
    Type: RecordingType;
    Tier: RecordingTier;
    Created?: string;
    IsActive?: boolean;
}
