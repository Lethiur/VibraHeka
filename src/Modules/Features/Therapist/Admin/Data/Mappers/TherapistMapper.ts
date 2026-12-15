import Therapist from "@therapist/Domain/Entities/Therapist";
import { CreateTherapistEntity } from "@therapist/Domain/Entities/CreateTherapistEntity";
import { TherapistsErrors } from "@therapist/Domain/Errors/TherapistsErrors";
import { parseErrorCode } from "@core/Domain/Errors/ParseErrorCode";
import { AdminGetAllTherapists200ResponseInner, CreateTherapistRequest } from "@/Generated/api/users";

export default class TherapistMapper {
    public ToDomain(dto: AdminGetAllTherapists200ResponseInner): Therapist {
        return new Therapist({
            Id: dto.id,
            FirstName: dto.firstName,
            LastName: dto.lastName,
            MiddleName: dto.middleName ?? "",
            Bio: dto.bio,
            Email: dto.email,
            TimezoneID: dto.timezoneID,
        });
    }

    public ToCreateRequest(entity: CreateTherapistEntity): CreateTherapistRequest {
        return {
            email: entity.Email,
            firstName: entity.FirstName,
            middleName: entity.MiddleName,
            lastName: entity.LastName,
            phoneNumber: entity.PhoneNumber,
            bio: entity.Bio,
            timezoneID: entity.TimezoneID,
        };
    }

    public ToError(code: string, fallback: TherapistsErrors = TherapistsErrors.GENERAL_ERROR): TherapistsErrors {
        return parseErrorCode(TherapistsErrors, code, fallback);
    }
}
