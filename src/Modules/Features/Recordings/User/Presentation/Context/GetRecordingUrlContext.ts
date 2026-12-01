import { createContext } from "react";
import { getRecordingUrlUseCase } from "@recordings/User/Composition/RecordingsComposition";
import { IGetRecordingUrlUseCase } from "@recordings/User/Application/UseCases/GetRecordingUrl/IGetRecordingUrlUseCase";

const GetRecordingUrlContext = createContext<IGetRecordingUrlUseCase>(getRecordingUrlUseCase);

export default GetRecordingUrlContext;
