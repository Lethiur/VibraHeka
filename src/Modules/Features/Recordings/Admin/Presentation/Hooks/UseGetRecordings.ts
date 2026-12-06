import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import GenericUseQuery from "@core/Presentation/Hooks/GenericUseQuery";
import GetRecordingsContext from "@recordings/Admin/Presentation/Context/GetRecordingsContext";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

export const RECORDINGS_QUERY_KEY = ["recordings"];

export default function UseGetRecordings() {
    const UseCase = useContext(GetRecordingsContext);
    const queryClient = useQueryClient();

    const { data, isLoading, error } = GenericUseQuery<RecordingEntity[], RecordingsErrors>(
        RECORDINGS_QUERY_KEY,
        () => UseCase.Execute(),
    );

    const refetch = () => queryClient.invalidateQueries({ queryKey: RECORDINGS_QUERY_KEY });

    return {
        recordings: data ?? [],
        loading: isLoading,
        error: error ?? null,
        refetch,
    };
}
