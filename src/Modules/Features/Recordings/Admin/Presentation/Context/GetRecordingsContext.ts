import { createContext } from "react";
import { getRecordingsUseCase } from "@recordings/Admin/Composition/RecordingsComposition";
import { IGetRecordingsUseCase } from "@recordings/Admin/Application/UseCases/GetRecordings/IGetRecordingsUseCase";

const GetRecordingsContext = createContext<IGetRecordingsUseCase>(getRecordingsUseCase);

export default GetRecordingsContext;

