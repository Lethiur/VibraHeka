import { ITherapistRepository } from "@admin/addTherapist/Domain/Repositories/ITherapistRepository";
import { Result } from "neverthrow";
import Therapist from "../../Domain/Entities/Therapist";
import { TherapistsErrors } from "../../Domain/Errors/TherapistsErrors";
import TherapistDatasource from "@admin/addTherapist/Data/Datasources/TherapistDatasource";
import { TherapistAPIErrors } from "@admin/addTherapist/Data/Errors/TherapistAPIErrors";
import { CreateTherapistEntity } from "@admin/addTherapist/Domain/Entities/CreateTherapistEntity";
import TherapistMapper from "@admin/addTherapist/Data/Mappers/TherapistMapper";
import { AdminGetAllTherapists200ResponseInner, CreateTherapistResponse } from "@/Generated/api/users";

/**
 * TherapistRepositoryImpl is responsible for providing implementations of the ITherapistRepository interface.
 * It includes methods to retrieve and create therapist records.
 */
export default class TherapistRepositoryImpl implements ITherapistRepository {

    constructor(
        private readonly Datasource: TherapistDatasource,
        private readonly Mapper: TherapistMapper = new TherapistMapper()
    ) {
    }

    /**
     * Retrieves a list of all therapists.
     * @return {Promise<Result<Therapist[], TherapistsErrors>>} A promise that resolves with a result containing either an array of therapists or an error indicating the failure reason.
     */
    public async GetAllTherapists(): Promise<Result<Therapist[], TherapistsErrors>> {
        const getTherapistResult: Result<AdminGetAllTherapists200ResponseInner[], TherapistAPIErrors> = await this.Datasource.GetAllTherapists();

        return getTherapistResult
            .map((dto: AdminGetAllTherapists200ResponseInner[]) => dto.map((item) => this.Mapper.ToDomain(item)))
            .mapErr((e) => this.Mapper.ToError(e, TherapistsErrors.GENERAL_ERROR));
    }

    /**
     * Creates a new therapist record in the system.
     *
     * @param therapist The therapist object containing all necessary details to create the record.
     * @return A Promise that resolves to a Result object containing either the ID of the created therapist (string) on success or an error (TherapistsErrors) on failure.
     */
    public async CreateTherapist(therapist: CreateTherapistEntity): Promise<Result<string, TherapistsErrors>> {
        const dto = this.Mapper.ToCreateRequest(therapist);

        const result: Result<CreateTherapistResponse, TherapistAPIErrors> = await this.Datasource.CreateTherapist(dto);

        return result
            .map((response) => response.id)
            .mapErr((e) => this.Mapper.ToError(e, TherapistsErrors.GENERAL_ERROR));
    }
}
