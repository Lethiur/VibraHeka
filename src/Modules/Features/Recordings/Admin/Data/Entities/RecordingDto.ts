import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@recordings/Domain/Enums/RecordingType";

export interface RecordingDto {
    id: string;
    name: string;
    description: string;
    recordingType: RecordingType;
    tier: RecordingTier;
    created: string;
    isActive: boolean;
}

