import { createContext } from "react";
import { deleteRecordingUseCase } from "@recordings/Admin/Composition/RecordingsComposition";
import { IDeleteRecordingUseCase } from "@recordings/Admin/Application/UseCases/DeleteRecording/IDeleteRecordingUseCase";

const DeleteRecordingContext = createContext<IDeleteRecordingUseCase>(deleteRecordingUseCase);

export default DeleteRecordingContext;

