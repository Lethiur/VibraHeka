import RecordingsDatasource from "@recordings/User/Data/Datasources/RecordingsDatasource";
import RecordingsRepositoryImpl from "@recordings/User/Data/Repositories/RecordingsRepositoryImpl";
import { GetRecordingsUseCase } from "@recordings/User/Application/UseCases/GetRecordings/GetRecordingsUseCase";
import { GetRecordingUrlUseCase } from "@recordings/User/Application/UseCases/GetRecordingUrl/GetRecordingUrlUseCase";

const datasource = new RecordingsDatasource();
const repository = new RecordingsRepositoryImpl(datasource);

export const getRecordingsUseCase = new GetRecordingsUseCase(repository);
export const getRecordingUrlUseCase = new GetRecordingUrlUseCase(repository);
