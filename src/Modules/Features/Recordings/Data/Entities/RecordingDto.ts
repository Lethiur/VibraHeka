import { RecordingTier } from "@/Modules/Features/Recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@/Modules/Features/Recordings/Domain/Enums/RecordingType";

export interface RecordingDto {
    id: string;
    name: string;
    description: string;
    recordingType: RecordingType;
    tier: RecordingTier;
    created: string;
    isActive: boolean;
}

