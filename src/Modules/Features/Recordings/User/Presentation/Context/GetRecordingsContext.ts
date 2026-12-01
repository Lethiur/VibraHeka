import { createContext } from "react";
import { getRecordingsUseCase } from "@recordings/User/Composition/RecordingsComposition";
import { IGetRecordingsUseCase } from "@recordings/User/Application/UseCases/GetRecordings/IGetRecordingsUseCase";

const GetRecordingsContext = createContext<IGetRecordingsUseCase>(getRecordingsUseCase);

export default GetRecordingsContext;
