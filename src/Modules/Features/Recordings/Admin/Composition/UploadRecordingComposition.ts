import CreateRecordingValidator from "@recordings/Admin/Application/Validators/CreateRecordingValidator";
import { IUploadRecordingUseCase } from "@recordings/Admin/Application/UseCases/UploadRecording/IUploadRecordingUseCase";
import UploadRecordingUseCaseImpl from "@recordings/Admin/Application/UseCases/UploadRecording/UploadRecordingUseCaseImpl";
import RecordingsDatasource from "@recordings/Admin/Data/Datasources/RecordingsDatasource";
import RecordingsRepositoryImpl from "@recordings/Admin/Data/Repositories/RecordingsRepositoryImpl";
import { IRecordingsRepository } from "@recordings/Domain/Repositories/IRecordingsRepository";

const datasource: RecordingsDatasource = new RecordingsDatasource();
const repository: IRecordingsRepository = new RecordingsRepositoryImpl(datasource);
const uploadRecordingUseCase: IUploadRecordingUseCase = new UploadRecordingUseCaseImpl(repository, new CreateRecordingValidator());

export default uploadRecordingUseCase;

