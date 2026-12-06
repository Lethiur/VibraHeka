import { useContext } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useAtomValue } from "jotai";
import GenericUseQuery from "@core/Presentation/Hooks/GenericUseQuery";
import { isAuthenticatedAtom } from "@core/Presentation/Storage/AuthAtom";
import GetRecordingsContext from "@recordings/User/Presentation/Context/GetRecordingsContext";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

export const RECORDINGS_QUERY_KEY = ["user_recordings"];

export default function UseGetRecordings() {
    const UseCase = useContext(GetRecordingsContext);
    const queryClient = useQueryClient();
    const isAuthenticated = useAtomValue(isAuthenticatedAtom);

    const { data, isLoading, error } = GenericUseQuery<RecordingEntity[], RecordingsErrors>(
        RECORDINGS_QUERY_KEY,
        () => UseCase.Execute(),
        { enabled: isAuthenticated },
    );

    const refetch = () => {
        if (!isAuthenticated) return Promise.resolve();
        return queryClient.invalidateQueries({ queryKey: RECORDINGS_QUERY_KEY });
    };

    return {
        recordings: data ?? [],
        loading: isAuthenticated ? isLoading : false,
        error: isAuthenticated ? (error ?? null) : null,
        refetch,
    };
}
