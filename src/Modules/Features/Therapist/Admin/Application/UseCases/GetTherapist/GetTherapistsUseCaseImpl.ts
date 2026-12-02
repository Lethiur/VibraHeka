import {IGetTherapistsUseCase} from "@therapist/Admin/Application/UseCases/GetTherapist/IGetTherapistsUseCase";
import { Result } from "neverthrow";
import Therapist from "@therapist/Domain/Entities/Therapist";
import {TherapistsErrors} from "@therapist/Domain/Errors/TherapistsErrors";
import {ITherapistRepository} from "@therapist/Domain/Repositories/ITherapistRepository";

export default class GetTherapistsUseCaseImpl implements IGetTherapistsUseCase {

    constructor(private Repository : ITherapistRepository) {
    }
    
    execute(): Promise<Result<Therapist[], TherapistsErrors>> {
        return this.Repository.GetAllTherapists();
    }
    
}