import { RecordingType } from "@/Modules/Features/Recordings/User/Domain/Enums/RecordingType";
import { RecordingTier } from "@/Modules/Features/Recordings/User/Domain/Enums/RecordingTier";

export { RecordingTier };

export interface RecordingDto {
    id: string;
    name: string;
    description: string;
    type: RecordingType;
    tier: RecordingTier;
}