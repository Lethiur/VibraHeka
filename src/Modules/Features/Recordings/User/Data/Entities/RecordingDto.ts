import { RecordingType } from "@recordings/Domain/Enums/RecordingType";
import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";

export { RecordingTier };

export interface RecordingDto {
    id: string;
    name: string;
    description: string;
    type: RecordingType;
    tier: RecordingTier;
}