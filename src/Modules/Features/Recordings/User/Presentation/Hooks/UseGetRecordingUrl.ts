import { useContext } from "react";
import { useAtomValue } from "jotai";
import { useTranslation } from "react-i18next";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import { isAuthenticatedAtom } from "@core/Presentation/Storage/AuthAtom";
import GetRecordingUrlContext from "@recordings/User/Presentation/Context/GetRecordingUrlContext";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

export default function UseGetRecordingUrl() {
    const UseCase = useContext(GetRecordingUrlContext);
    const { ShowNotification } = UseToast();
    const { t } = useTranslation();
    const isAuthenticated = useAtomValue(isAuthenticatedAtom);

    const mutation = GenericUseMutation<string, RecordingsErrors, string>(
        ["user_recordings", "url"],
        (recordingId) => UseCase.Execute(recordingId),
        {
            onError: (error) => {
                ShowNotification(
                    t("pages.recordings.messages.error_url_title", "Error"),
                    t(`errors.recordings.${error}`, "No se pudo obtener la URL de la grabación."),
                    NotificationVariant.Error
                );
            },
        },
    );

    const getRecordingUrl = async (recordingId: string) => {
        if (!isAuthenticated) return "";
        return mutation.executeAsync(recordingId);
    };

    return {
        getRecordingUrl,
        loading: isAuthenticated ? mutation.loading : false,
        error: isAuthenticated ? mutation.error : null,
    };
}
