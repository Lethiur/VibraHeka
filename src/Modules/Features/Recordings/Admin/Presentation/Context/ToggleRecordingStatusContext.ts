import { createContext } from "react";
import { toggleRecordingStatusUseCase } from "@recordings/Admin/Composition/RecordingsComposition";
import { IToggleRecordingStatusUseCase } from "@recordings/Admin/Application/UseCases/ToggleRecordingStatus/IToggleRecordingStatusUseCase";

const ToggleRecordingStatusContext = createContext<IToggleRecordingStatusUseCase>(toggleRecordingStatusUseCase);

export default ToggleRecordingStatusContext;