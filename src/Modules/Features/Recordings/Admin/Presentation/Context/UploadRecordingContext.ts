import { createContext } from "react";
import uploadRecordingUseCase from "@recordings/Domain/Composition/UploadRecordingComposition";

const UploadRecordingContext = createContext(uploadRecordingUseCase);

export default UploadRecordingContext;

