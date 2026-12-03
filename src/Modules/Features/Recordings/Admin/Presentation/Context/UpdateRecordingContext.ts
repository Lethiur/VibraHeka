import { createContext } from "react";
import { IUpdateRecordingUseCase } from "@recordings/Admin/Application/UseCases/UpdateRecording/IUpdateRecordingUseCase";
import { updateRecordingUseCase } from "@recordings/Admin/Composition/RecordingsComposition";

const UpdateRecordingContext = createContext<IUpdateRecordingUseCase>(updateRecordingUseCase);

export default UpdateRecordingContext;
