import { createContext } from "react";
import uploadRecordingUseCase from "@recordings/Admin/Composition/UploadRecordingComposition";

const UploadRecordingContext = createContext(uploadRecordingUseCase);

export default UploadRecordingContext;

