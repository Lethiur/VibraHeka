import RecordingMapper from "@recordings/Admin/Data/Mappers/RecordingMapper";
import { RecordingsApiErrors } from "@recordings/Admin/Data/Errors/RecordingsApiErrors";
import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@recordings/Domain/Enums/RecordingType";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";
import {
    UpdateRecordingRequestTierEnum,
    UpdateRecordingRequestTypeEnum,
} from "@/Generated/api/recordings";

describe("RecordingMapper", () => {
    const mapper = new RecordingMapper();

    describe("ToUpdateRequest", () => {
        it.each([
            [RecordingType.MEDITACION, UpdateRecordingRequestTypeEnum.Meditacion],
            [RecordingType.MASTERCLASS, UpdateRecordingRequestTypeEnum.Masterclass],
            [RecordingType.TALLER, UpdateRecordingRequestTypeEnum.Taller],
            [RecordingType.CONSTELLATION, UpdateRecordingRequestTypeEnum.Constellation],
        ])("maps RecordingType %s to UpdateRecordingRequestTypeEnum %s", (domainType, apiType) => {
            const request = mapper.ToUpdateRequest({
                Id: "rec-1",
                Name: "Grabación Editada",
                Description: "Descripción editada",
                Type: domainType,
                Tier: RecordingTier.PREMIUM,
            });

            expect(request).toEqual({
                name: "Grabación Editada",
                description: "Descripción editada",
                type: apiType,
                tier: UpdateRecordingRequestTierEnum.Premium,
            });
        });

        it.each([
            [RecordingTier.FREE, UpdateRecordingRequestTierEnum.Free],
            [RecordingTier.PREMIUM, UpdateRecordingRequestTierEnum.Premium],
            [
                RecordingTier.DISCOUNT_FOR_MEMBERS,
                UpdateRecordingRequestTierEnum.DiscountForMembers,
            ],
        ])("maps RecordingTier %s to UpdateRecordingRequestTierEnum %s", (domainTier, apiTier) => {
            const request = mapper.ToUpdateRequest({
                Id: "rec-1",
                Name: "Grabación Editada",
                Description: "Descripción editada",
                Type: RecordingType.TALLER,
                Tier: domainTier,
            });

            expect(request.tier).toBe(apiTier);
        });
    });

    describe("ToError", () => {
        it("maps CAT-016 to RecordingsErrors.UPDATE_FAILED", () => {
            expect(
                mapper.ToError(
                    RecordingsApiErrors.CATALOG_UPDATE_FAILED,
                    RecordingsErrors.GENERAL_ERROR
                )
            ).toBe(RecordingsErrors.UPDATE_FAILED);
            expect(mapper.ToError("CAT-016", RecordingsErrors.GENERAL_ERROR)).toBe(
                RecordingsErrors.UPDATE_FAILED
            );
        });

        it("maps REC-001 and CAT-001 to RecordingsErrors.NOT_FOUND", () => {
            expect(mapper.ToError("REC-001", RecordingsErrors.GENERAL_ERROR)).toBe(
                RecordingsErrors.NOT_FOUND
            );
            expect(mapper.ToError("CAT-001", RecordingsErrors.GENERAL_ERROR)).toBe(
                RecordingsErrors.NOT_FOUND
            );
        });

        it("returns fallback when code is unknown", () => {
            expect(
                mapper.ToError("UNKNOWN-CODE", RecordingsErrors.UPDATE_FAILED)
            ).toBe(RecordingsErrors.UPDATE_FAILED);
        });
    });
});
