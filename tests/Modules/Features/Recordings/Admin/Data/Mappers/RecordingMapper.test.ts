import RecordingMapper from "@recordings/Admin/Data/Mappers/RecordingMapper";
import { RecordingsApiErrors } from "@recordings/Data/Errors/RecordingsApiErrors";
import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@recordings/Domain/Enums/RecordingType";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";
import { es } from "@core/i18n/locales/es";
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

        it("maps 404 without an error code, REC-001, and CAT-001 to NOT_FOUND", () => {
            expect(mapper.ToError("NOT_FOUND", RecordingsErrors.GENERAL_ERROR)).toBe(
                RecordingsErrors.NOT_FOUND
            );
            expect(mapper.ToError("REC-001", RecordingsErrors.GENERAL_ERROR)).toBe(
                RecordingsErrors.NOT_FOUND
            );
            expect(mapper.ToError("CAT-001", RecordingsErrors.GENERAL_ERROR)).toBe(
                RecordingsErrors.NOT_FOUND
            );
        });

        it("maps REC-004 to RecordingsErrors.DELETE_FAILED", () => {
            expect(
                mapper.ToError(
                    RecordingsApiErrors.RECORDING_DELETE_FAILED,
                    RecordingsErrors.GENERAL_ERROR
                )
            ).toBe(RecordingsErrors.DELETE_FAILED);
        });

        it.each([
            ["REC-001", RecordingsErrors.NOT_FOUND],
            ["REC-002", RecordingsErrors.INVALID_RECORDING_ID],
            ["REC-003", RecordingsErrors.ONLY_FOR_SUBSCRIBERS],
            ["REC-004", RecordingsErrors.DELETE_FAILED],
            ["REC-005", RecordingsErrors.PERSISTENCE_FAILED],
            ["REC-006", RecordingsErrors.INVALID_NAME],
            ["REC-007", RecordingsErrors.INVALID_DESCRIPTION],
            ["REC-008", RecordingsErrors.INVALID_TYPE],
            ["REC-009", RecordingsErrors.INVALID_TIER],
            ["REC-010", RecordingsErrors.INVALID_FILE],
            ["REC-011", RecordingsErrors.UPLOAD_FAILED],
            ["REC-012", RecordingsErrors.URL_GENERATION_FAILED],
            ["E-999", RecordingsErrors.UNEXPECTED_SERVER_ERROR],
        ])("maps %s to its domain error", (code, expectedError) => {
            expect(mapper.ToError(code, RecordingsErrors.GENERAL_ERROR)).toBe(expectedError);
            expect(es.translation.errors.recordings[expectedError]).toBeDefined();
        });

        it.each([
            [RecordingsErrors.INVALID_RECORDING_ID, "El identificador de la grabación no es válido."],
            [RecordingsErrors.ONLY_FOR_SUBSCRIBERS, "Necesitas una suscripción activa para acceder a esta grabación."],
            [RecordingsErrors.PERSISTENCE_FAILED, "No se pudo guardar la grabación."],
            [RecordingsErrors.INVALID_FILE, "El archivo de grabación no es válido."],
        ])("provides a Spanish translation for %s", (code, expectedMessage) => {
            expect(es.translation.errors.recordings[code]).toBe(expectedMessage);
        });

        it("returns fallback when code is unknown", () => {
            expect(
                mapper.ToError("UNKNOWN-CODE", RecordingsErrors.UPDATE_FAILED)
            ).toBe(RecordingsErrors.UPDATE_FAILED);
        });
    });
});
