import GetRecordingsUseCaseImpl from "@recordings/Admin/Application/UseCases/GetRecordings/GetRecordingsUseCaseImpl";
import DeleteRecordingUseCaseImpl from "@recordings/Admin/Application/UseCases/DeleteRecording/DeleteRecordingUseCaseImpl";
import ToggleRecordingStatusUseCaseImpl from "@recordings/Admin/Application/UseCases/ToggleRecordingStatus/ToggleRecordingStatusUseCaseImpl";
import RecordingsDatasource from "@recordings/Admin/Data/Datasources/RecordingsDatasource";
import RecordingsRepositoryImpl from "@recordings/Admin/Data/Repositories/RecordingsRepositoryImpl";
import { IGetRecordingsUseCase } from "@recordings/Admin/Application/UseCases/GetRecordings/IGetRecordingsUseCase";
import { IDeleteRecordingUseCase } from "@recordings/Admin/Application/UseCases/DeleteRecording/IDeleteRecordingUseCase";
import { IToggleRecordingStatusUseCase } from "@recordings/Admin/Application/UseCases/ToggleRecordingStatus/IToggleRecordingStatusUseCase";
import { IRecordingsRepository } from "@recordings/Domain/Repositories/IRecordingsRepository";

const datasource: RecordingsDatasource = new RecordingsDatasource();
const repository: IRecordingsRepository = new RecordingsRepositoryImpl(datasource);

export const getRecordingsUseCase: IGetRecordingsUseCase = new GetRecordingsUseCaseImpl(repository);
export const deleteRecordingUseCase: IDeleteRecordingUseCase = new DeleteRecordingUseCaseImpl(repository);
export const toggleRecordingStatusUseCase: IToggleRecordingStatusUseCase = new ToggleRecordingStatusUseCaseImpl(repository);

