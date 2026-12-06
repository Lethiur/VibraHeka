import { useContext, useState } from "react";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import { RECORDINGS_QUERY_KEY } from "@recordings/Admin/Presentation/Hooks/UseGetRecordings";
import UploadRecordingContext from "@recordings/Admin/Presentation/Context/UploadRecordingContext";
import { CreateRecordingEntity } from "@recordings/Domain/Entities/CreateRecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

export default function UseUploadRecording() {
    const UseCase = useContext(UploadRecordingContext);
    const [uploadProgress, setUploadProgress] = useState<number>(0);

    const mutation = GenericUseMutation<string, RecordingsErrors, CreateRecordingEntity>(
        ["recordings", "upload"],
        (data) => {
            setUploadProgress(0);
            return UseCase.Execute(data, setUploadProgress);
        },
        {
            fallbackError: RecordingsErrors.GENERAL_ERROR,
            invalidateQueryKeys: [RECORDINGS_QUERY_KEY],
        },
    );

    const UploadRecording = async (data: CreateRecordingEntity): Promise<void> => {
        await mutation.executeResult(data);
    };

    return {
        UploadRecording,
        recordingID: mutation.data ?? null,
        uploadProgress,
        loading: mutation.loading,
        error: mutation.error,
        validationErrors: mutation.validationErrors ?? {},
        reset: mutation.reset,
    };
}
