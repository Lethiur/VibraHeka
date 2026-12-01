import { IUserprofile } from "@users/Domain/Entities/IUserProfile";
import { GetUserDetails200Response, UpdateProfileRequest } from "@/Generated/api/users";
import IUpdateProfileRequest from "@users/Data/Requests/IUpdateProfileRequest.ts";

export default class UserMapper {
  public ToDomain(dto: GetUserDetails200Response): IUserprofile {
    return {
      Id: dto.id,
      FirstName: dto.firstName,
      MiddleName: dto.middleName || "",
      LastName: dto.lastName,
      Email: dto.email,
      Phone: dto.phoneNumber,
      Bio: dto.bio,
      AvatarUrl: "",
      TimeZone: dto.timezoneID || "Europe/Madrid",
    };
  }

  public ToUpdateProfileRequest(domainRequest: IUpdateProfileRequest): UpdateProfileRequest {
    return {
      email: domainRequest.email,
      firstName: domainRequest.firstName,
      middleName: domainRequest.middleName,
      lastName: domainRequest.lastName,
      bio: domainRequest.bio,
      phoneNumber: domainRequest.phoneNumber,
      profilePictureUrl: domainRequest.avatarUrl,
      timezoneID: domainRequest.timeZoneID,
    };
  }
}
