import GetRecordingsUseCaseImpl from "@recordings/Admin/Application/UseCases/GetRecordings/GetRecordingsUseCaseImpl";
import DeleteRecordingUseCaseImpl from "@recordings/Admin/Application/UseCases/DeleteRecording/DeleteRecordingUseCaseImpl";
import ToggleRecordingStatusUseCaseImpl from "@recordings/Admin/Application/UseCases/ToggleRecordingStatus/ToggleRecordingStatusUseCaseImpl";
import UpdateRecordingUseCaseImpl from "@recordings/Admin/Application/UseCases/UpdateRecording/UpdateRecordingUseCaseImpl";
import UpdateRecordingValidator from "@recordings/Admin/Application/Validators/UpdateRecordingValidator";
import RecordingsDatasource from "@recordings/Admin/Data/Datasources/RecordingsDatasource";
import RecordingsRepositoryImpl from "@recordings/Admin/Data/Repositories/RecordingsRepositoryImpl";
import { IGetRecordingsUseCase } from "@recordings/Admin/Application/UseCases/GetRecordings/IGetRecordingsUseCase";
import { IDeleteRecordingUseCase } from "@recordings/Admin/Application/UseCases/DeleteRecording/IDeleteRecordingUseCase";
import { IToggleRecordingStatusUseCase } from "@recordings/Admin/Application/UseCases/ToggleRecordingStatus/IToggleRecordingStatusUseCase";
import { IUpdateRecordingUseCase } from "@recordings/Admin/Application/UseCases/UpdateRecording/IUpdateRecordingUseCase";
import { IRecordingsRepository } from "@recordings/Domain/Repositories/IRecordingsRepository";

const datasource: RecordingsDatasource = new RecordingsDatasource();
const repository: IRecordingsRepository = new RecordingsRepositoryImpl(datasource);

export const getRecordingsUseCase: IGetRecordingsUseCase = new GetRecordingsUseCaseImpl(repository);
export const deleteRecordingUseCase: IDeleteRecordingUseCase = new DeleteRecordingUseCaseImpl(repository);
export const toggleRecordingStatusUseCase: IToggleRecordingStatusUseCase = new ToggleRecordingStatusUseCaseImpl(repository);
export const updateRecordingUseCase: IUpdateRecordingUseCase = new UpdateRecordingUseCaseImpl(
    repository,
    new UpdateRecordingValidator()
);

