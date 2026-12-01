import { RecordingEntity } from "@/Modules/Features/Recordings/User/Domain/Entities/RecordingEntity";
import { RecordingTier } from "@/Modules/Features/Recordings/User/Domain/Enums/RecordingTier";
import { RecordingType } from "@/Modules/Features/Recordings/User/Domain/Enums/RecordingType";
import {
    GetRecordingsResponseRecordingsInner,
    GetRecordingsResponseRecordingsInnerTierEnum,
    GetRecordingsResponseRecordingsInnerTypeEnum,
} from "@/Generated/api/recordings";

export default class RecordingEntityMapper {
    private mapApiRecordingType(type?: GetRecordingsResponseRecordingsInnerTypeEnum): RecordingType {
        switch (type) {
            case GetRecordingsResponseRecordingsInnerTypeEnum.Masterclass:
                return RecordingType.MASTERCLASS;
            case GetRecordingsResponseRecordingsInnerTypeEnum.Taller:
                return RecordingType.TALLER;
            case GetRecordingsResponseRecordingsInnerTypeEnum.Meditacion:
            default:
                return RecordingType.MEDITACION;
        }
    }

    private mapApiRecordingTier(tier?: GetRecordingsResponseRecordingsInnerTierEnum): RecordingTier {
        switch (tier) {
            case GetRecordingsResponseRecordingsInnerTierEnum.Premium:
                return RecordingTier.PREMIUM;
            case GetRecordingsResponseRecordingsInnerTierEnum.DiscountForMembers:
                return RecordingTier.DISCOUNT_FOR_MEMBERS;
            case GetRecordingsResponseRecordingsInnerTierEnum.Free:
            default:
                return RecordingTier.FREE;
        }
    }

    private mapDomainRecordingType(type: RecordingType): GetRecordingsResponseRecordingsInnerTypeEnum {
        switch (type) {
            case RecordingType.MASTERCLASS:
                return GetRecordingsResponseRecordingsInnerTypeEnum.Masterclass;
            case RecordingType.TALLER:
                return GetRecordingsResponseRecordingsInnerTypeEnum.Taller;
            case RecordingType.MEDITACION:
            default:
                return GetRecordingsResponseRecordingsInnerTypeEnum.Meditacion;
        }
    }

    private mapDomainRecordingTier(tier: RecordingTier): GetRecordingsResponseRecordingsInnerTierEnum {
        switch (tier) {
            case RecordingTier.PREMIUM:
                return GetRecordingsResponseRecordingsInnerTierEnum.Premium;
            case RecordingTier.DISCOUNT_FOR_MEMBERS:
                return GetRecordingsResponseRecordingsInnerTierEnum.DiscountForMembers;
            case RecordingTier.FREE:
            default:
                return GetRecordingsResponseRecordingsInnerTierEnum.Free;
        }
    }

    public ToDomain(dto: GetRecordingsResponseRecordingsInner): RecordingEntity {
        return {
            Name: dto.name ?? "",
            Type: this.mapApiRecordingType(dto.type),
            Id: dto.id ?? "",
            Description: dto.description ?? "",
            Tier: this.mapApiRecordingTier(dto.tier),
        };
    }

    public ToDto(entity: RecordingEntity): GetRecordingsResponseRecordingsInner {
        return {
            name: entity.Name,
            type: this.mapDomainRecordingType(entity.Type),
            tier: this.mapDomainRecordingTier(entity.Tier ?? RecordingTier.FREE),
            id: entity.Id,
            description: entity.Description,
        };
    }
}
