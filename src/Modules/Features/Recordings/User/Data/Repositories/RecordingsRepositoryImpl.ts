import IRecordingsRepository from "@recordings/Domain/Repositories/IUserRecordingsRepository";
import { Result } from "neverthrow";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";
import RecordingsDatasource from "../Datasources/RecordingsDatasource";
import RecordingEntityMapper from "../Mappers/RecordingEntityMapper";
import { parseErrorCode } from "@core/Domain/Errors/ParseErrorCode";

export default class RecordingsRepositoryImpl implements IRecordingsRepository {

    private readonly RecordingEntityMapper: RecordingEntityMapper;

    constructor(private readonly Datasource: RecordingsDatasource) {
        this.RecordingEntityMapper = new RecordingEntityMapper();
    }

    public async GetRecordings(): Promise<Result<RecordingEntity[], RecordingsErrors>> {
        const datasourceResult = await this.Datasource.GetRecordings();
        return datasourceResult
            .map((response) => response.recordings.map((dto) => this.RecordingEntityMapper.ToDomain(dto)))
            .mapErr((error) => parseErrorCode(RecordingsErrors, error, RecordingsErrors.LIST_FAILED));
    }

    public async GetRecordingUrl(recordingId: string): Promise<Result<string, RecordingsErrors>> {
        const datasourceResult = await this.Datasource.GetRecordingUrl(recordingId);
        return datasourceResult
            .map((recordingUrl) => recordingUrl.downloadUrl)
            .mapErr((error) => parseErrorCode(RecordingsErrors, error, RecordingsErrors.URL_GENERATION_FAILED));
    }
}
