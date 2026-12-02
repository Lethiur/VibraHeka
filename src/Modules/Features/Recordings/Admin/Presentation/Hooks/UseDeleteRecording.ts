import { useContext, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import DeleteRecordingContext from "@recordings/Admin/Presentation/Context/DeleteRecordingContext";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { RECORDINGS_QUERY_KEY } from "@recordings/Admin/Presentation/Hooks/UseGetRecordings";

export default function UseDeleteRecording() {
    const UseCase = useContext(DeleteRecordingContext);
    const queryClient = useQueryClient();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<RecordingsErrors | null>(null);

    const DeleteRecording = async (id: string): Promise<boolean> => {
        setLoading(true);
        setError(null);

        try {
            const result = await UseCase.Execute(id);
            if (result.isOk()) {
                queryClient.setQueryData<RecordingEntity[]>(RECORDINGS_QUERY_KEY, (prev) =>
                    (prev ?? []).filter((r) => r.Id !== id)
                );
                return true;
            }
            setError(result.error);
            return false;
        } catch {
            setError(RecordingsErrors.DELETE_FAILED);
            return false;
        } finally {
            setLoading(false);
        }
    };

    return { DeleteRecording, loading, error };
}

