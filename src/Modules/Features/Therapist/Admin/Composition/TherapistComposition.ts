import GetTherapistsUseCaseImpl
    from "@therapist/Admin/Application/UseCases/GetTherapist/GetTherapistsUseCaseImpl";
import {IGetTherapistsUseCase} from "@therapist/Admin/Application/UseCases/GetTherapist/IGetTherapistsUseCase";
import TherapistDatasource from "@therapist/Admin/Data/Datasources/TherapistDatasource";
import {ITherapistRepository} from "@therapist/Domain/Repositories/ITherapistRepository";
import TherapistRepositoryImpl from "@therapist/Admin/Data/Repositories/TherapistRepositoryImpl";
import {IAddTherapistUseCase} from "@therapist/Admin/Application/UseCases/AddTherapist/IAddTherapistUseCase";
import AddTherapistUseCaseImpl from "@therapist/Admin/Application/UseCases/AddTherapist/AddTherapistUseCaseImpl";
import CreateTherapistRequestValidator
    from "@therapist/Admin/Application/Validators/CreateTherapistRequestValidator";


const datasource : TherapistDatasource = new TherapistDatasource();
const repository : ITherapistRepository = new TherapistRepositoryImpl(datasource);

export const GetTherapistUseCase : IGetTherapistsUseCase = new GetTherapistsUseCaseImpl(repository);

export const AddTherapistUseCase : IAddTherapistUseCase = new AddTherapistUseCaseImpl(repository, new CreateTherapistRequestValidator());

