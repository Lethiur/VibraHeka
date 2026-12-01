import { RecordingEntity } from "@/Modules/Features/Recordings/Domain/Entities/RecordingEntity";
import { CreateRecordingEntity } from "@/Modules/Features/Recordings/Domain/Entities/CreateRecordingEntity";
import { RecordingTier } from "@/Modules/Features/Recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@/Modules/Features/Recordings/Domain/Enums/RecordingType";
import AddRecordingResponse from "@/Modules/Features/Recordings/Domain/Entities/AddRecordingResponse";
import { RecordingsErrors } from "@/Modules/Features/Recordings/Domain/Errors/RecordingsErrors";
import { RecordingsApiErrors } from "@/Modules/Features/Recordings/Data/Errors/RecordingsApiErrors";
import {
  AdminGetRecordingResponseRecordingsInner,
  AdminGetRecordingResponseRecordingsInnerTierEnum,
  AdminGetRecordingResponseRecordingsInnerTypeEnum,
  CreateRecordingRequest,
  CreateRecordingRequestTierEnum,
  CreateRecordingRequestTypeEnum,
  CreateRecordingResponse,
  ModifyRecordingVisibilityRequest,
} from "@/Generated/api/recordings";

export default class RecordingMapper {
  private readonly errorMap: Partial<Record<RecordingsApiErrors, RecordingsErrors>> = {
    [RecordingsApiErrors.UNAUTHORIZED]: RecordingsErrors.UNAUTHORIZED,
    [RecordingsApiErrors.NETWORK_ERROR]: RecordingsErrors.NETWORK_ERROR,
    [RecordingsApiErrors.INVALID_FORM]: RecordingsErrors.UPLOAD_FAILED,
    [RecordingsApiErrors.UNKNOWN_ERROR]: RecordingsErrors.GENERAL_ERROR,
  };

  public ToError(code: string, fallback: RecordingsErrors): RecordingsErrors {
    return this.errorMap[code as RecordingsApiErrors] ?? fallback;
  }
  private mapApiRecordingType(type?: AdminGetRecordingResponseRecordingsInnerTypeEnum): RecordingType {
    switch (type) {
      case AdminGetRecordingResponseRecordingsInnerTypeEnum.Masterclass:
        return RecordingType.MASTERCLASS;
      case AdminGetRecordingResponseRecordingsInnerTypeEnum.Taller:
        return RecordingType.TALLER;
      case AdminGetRecordingResponseRecordingsInnerTypeEnum.Constellation:
        return RecordingType.CONSTELLATION;
      case AdminGetRecordingResponseRecordingsInnerTypeEnum.Meditacion:
      default:
        return RecordingType.MEDITACION;
    }
  }

  private mapApiRecordingTier(tier?: AdminGetRecordingResponseRecordingsInnerTierEnum): RecordingTier {
    switch (tier) {
      case AdminGetRecordingResponseRecordingsInnerTierEnum.Premium:
        return RecordingTier.PREMIUM;
      case AdminGetRecordingResponseRecordingsInnerTierEnum.DiscountForMembers:
        return RecordingTier.DISCOUNT_FOR_MEMBERS;
      case AdminGetRecordingResponseRecordingsInnerTierEnum.Free:
      default:
        return RecordingTier.FREE;
    }
  }

  private mapDomainRecordingTypeToApi(type: RecordingType): CreateRecordingRequestTypeEnum {
    switch (type) {
      case RecordingType.MASTERCLASS:
        return CreateRecordingRequestTypeEnum.Masterclass;
      case RecordingType.TALLER:
        return CreateRecordingRequestTypeEnum.Taller;
      case RecordingType.CONSTELLATION:
        return CreateRecordingRequestTypeEnum.Constellation;
      case RecordingType.MEDITACION:
      default:
        return CreateRecordingRequestTypeEnum.Meditacion;
    }
  }

  private mapDomainRecordingTierToApi(tier: RecordingTier): CreateRecordingRequestTierEnum {
    switch (tier) {
      case RecordingTier.PREMIUM:
        return CreateRecordingRequestTierEnum.Premium;
      case RecordingTier.DISCOUNT_FOR_MEMBERS:
        return CreateRecordingRequestTierEnum.DiscountForMembers;
      case RecordingTier.FREE:
      default:
        return CreateRecordingRequestTierEnum.Free;
    }
  }

  public ToDomain(dto: AdminGetRecordingResponseRecordingsInner): RecordingEntity {
    return {
      Id: dto.id ?? "",
      Name: dto.name ?? "",
      Description: dto.description ?? "",
      Tier: this.mapApiRecordingTier(dto.tier),
      Type: this.mapApiRecordingType(dto.type),
      Created: dto.createdAt ?? "",
      IsActive: dto.isActive ?? false,
    };
  }

  public ToCreateRequest(entity: CreateRecordingEntity): CreateRecordingRequest {
    return {
      name: entity.Name,
      description: entity.Description,
      price: entity.Price,
      currency: entity.CurrencyCode,
      tier: this.mapDomainRecordingTierToApi(entity.Tier),
      type: this.mapDomainRecordingTypeToApi(entity.Type),
    };
  }

  public ToAddRecordingResponse(dto: CreateRecordingResponse): AddRecordingResponse {
    return {
      RecordingId: dto.id,
      UploadUrl: dto.uploadUrl,
    };
  }

  public ToModifyVisibilityRequest(
    recordingId: string,
    visible: boolean
  ): ModifyRecordingVisibilityRequest {
    return {
      recordingId,
      visible,
    };
  }
}
