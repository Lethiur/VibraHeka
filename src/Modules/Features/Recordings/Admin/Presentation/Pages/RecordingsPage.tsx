import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Col, Container, ProgressBar, Row } from "react-bootstrap";
import VHModal from "@core/Presentation/Components/molecules/VHModal/VHModal";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import ConfirmationModal from "@core/Presentation/Components/molecules/ConfirmationModal/ConfirmationModal";
import { useTranslation } from "react-i18next";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import { CreateRecordingEntity } from "@recordings/Domain/Entities/CreateRecordingEntity";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { UpdateRecordingEntity } from "@recordings/Domain/Entities/UpdateRecordingEntity";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";
import UseUploadRecording from "@recordings/Admin/Presentation/Hooks/UseUploadRecording";
import UseGetRecordings, { RECORDINGS_QUERY_KEY } from "@recordings/Admin/Presentation/Hooks/UseGetRecordings";
import UseDeleteRecording from "@recordings/Admin/Presentation/Hooks/UseDeleteRecording";
import UseToggleRecordingStatus from "@recordings/Admin/Presentation/Hooks/UseToggleRecordingStatus";
import UseUpdateRecording from "@recordings/Admin/Presentation/Hooks/UseUpdateRecording";
import CreateRecordingForm from "@recordings/Admin/Presentation/Components/CreateRecordingForm/CreateRecordingForm";
import EditRecordingForm from "@recordings/Admin/Presentation/Components/EditRecordingForm/EditRecordingForm";
import RecordingList from "@recordings/Admin/Presentation/Components/RecordingList/RecordingList";
import "./RecordingsPage.scss";

export default function RecordingsPage() {
    const { t } = useTranslation();
    const { ShowNotification } = UseToast();
    const queryClient = useQueryClient();
    const {
        UploadRecording,
        recordingID,
        uploadProgress,
        loading,
        error,
        validationErrors,
        reset: resetUploadState,
    } = UseUploadRecording();
    const { recordings, loading: listLoading, error: listError } = UseGetRecordings();
    const { DeleteRecording, loading: deleteLoading } = UseDeleteRecording();
    const { ToggleStatus, loading: toggleLoading } = UseToggleRecordingStatus();
    const {
        UpdateRecording,
        Reset: resetUpdateState,
        loading: updateLoading,
        error: updateError,
        validationErrors: updateValidationErrors,
    } = UseUpdateRecording();
    const [showFormModal, setShowFormModal] = useState(false);
    const [editingRecording, setEditingRecording] = useState<RecordingEntity | null>(null);
    const [toggleConfirmation, setToggleConfirmation] = useState<{ id: string; activate: boolean } | null>(null);
    const pendingRecordingRef = useRef<CreateRecordingEntity | null>(null);

    useEffect(() => {
        if (!recordingID) return;
        setShowFormModal(false);
        const submitted = pendingRecordingRef.current;
        if (submitted) {
            const newRecording: RecordingEntity = {
                Id: recordingID,
                Name: submitted.Name,
                Description: submitted.Description,
                Type: submitted.Type,
                Tier: submitted.Tier,
                Created: new Date().toISOString(),
                IsActive: true,
            };
            queryClient.setQueryData<RecordingEntity[]>(RECORDINGS_QUERY_KEY, (prev) => [
                newRecording,
                ...(prev ?? []).filter((r) => r.Id !== recordingID),
            ]);
            pendingRecordingRef.current = null;
        }
        ShowNotification(
            t("pages.admin.recordings.messages.success_title"),
            t("pages.admin.recordings.messages.success_content"),
            NotificationVariant.Success,
        );
    }, [recordingID, queryClient, ShowNotification, t]);

    useEffect(() => {
        if (!error) return;
        ShowNotification(
            t("pages.admin.recordings.messages.error_title"),
            t(`errors.recordings.${error}`),
            NotificationVariant.Error,
        );
    }, [error, ShowNotification, t]);

    const handleSubmit = async (data: CreateRecordingEntity): Promise<void> => {
        pendingRecordingRef.current = data;
        await UploadRecording(data);
    };

    const handleOpenEdit = (recording: RecordingEntity): void => {
        resetUpdateState();
        setEditingRecording(recording);
    };

    const handleCloseEdit = (): void => {
        if (updateLoading) return;
        resetUpdateState();
        setEditingRecording(null);
    };

    const handleEditSubmit = async (data: UpdateRecordingEntity): Promise<void> => {
        const result = await UpdateRecording(data);
        if (result.ok) {
            resetUpdateState();
            setEditingRecording(null);
            ShowNotification(
                t("pages.admin.recordings.edit_modal.success_title"),
                t("pages.admin.recordings.edit_modal.success_content"),
                NotificationVariant.Success,
            );
        } else if (result.error) {
            ShowNotification(
                t("pages.admin.recordings.messages.error_title"),
                t(`errors.recordings.${result.error}`),
                NotificationVariant.Error,
            );
        }
    };

    const handleDelete = async (id: string): Promise<void> => {
        if (!window.confirm(t("pages.admin.recordings.list.delete_confirm"))) return;
        const success = await DeleteRecording(id);
        if (success) {
            ShowNotification(
                t("pages.admin.recordings.list.delete_success_title"),
                t("pages.admin.recordings.list.delete_success_content"),
                NotificationVariant.Success,
            );
        } else {
            ShowNotification(
                t("pages.admin.recordings.messages.error_title"),
                t(`errors.recordings.${RecordingsErrors.DELETE_FAILED}`),
                NotificationVariant.Error,
            );
        }
    };

    const handleToggleStatus = async (id: string, activate: boolean): Promise<void> => {
        setToggleConfirmation({ id, activate });
    };

    const handleCloseToggleConfirmation = (): void => {
        if (!toggleLoading) {
            setToggleConfirmation(null);
        }
    };

    const handleConfirmToggleStatus = async (): Promise<void> => {
        if (!toggleConfirmation) return;

        const { id, activate } = toggleConfirmation;
        setToggleConfirmation(null);
        const success = await ToggleStatus(id, activate);

        if (success) {
            ShowNotification(
                t("pages.admin.recordings.list.toggle_success_title"),
                t("pages.admin.recordings.list.toggle_success_content"),
                NotificationVariant.Success,
            );
        } else {
            ShowNotification(
                t("pages.admin.recordings.messages.error_title"),
                t(`errors.recordings.${RecordingsErrors.TOGGLE_STATUS_FAILED}`),
                NotificationVariant.Error,
            );
        }
    };

    return (
        <>
            <ConfirmationModal
                show={toggleConfirmation !== null}
                title={toggleConfirmation?.activate
                    ? t("pages.admin.recordings.activation_modal.activate_title")
                    : t("pages.admin.recordings.activation_modal.deactivate_title")}
                description={toggleConfirmation?.activate
                    ? t("pages.admin.recordings.list.activate_confirm")
                    : t("pages.admin.recordings.list.deactivate_confirm")}
                confirmLabel={toggleConfirmation?.activate
                    ? t("pages.admin.recordings.list.activate_button")
                    : t("pages.admin.recordings.list.deactivate_button")}
                cancelLabel={t("pages.admin.recordings.activation_modal.cancel_button")}
                loading={toggleLoading}
                onCancel={handleCloseToggleConfirmation}
                onConfirm={handleConfirmToggleStatus}
            />
            <VHModal
                show={showFormModal}
                size="lg"
                backdrop={loading ? "static" : true}
                keyboard={!loading}
                onHide={() => { if (!loading) setShowFormModal(false); }}
                centered
            >
                <VHModal.Header closeButton={!loading}>
                    <VHModal.Title>{t("pages.admin.recordings.form.title")}</VHModal.Title>
                </VHModal.Header>
                <VHModal.Body>
                    <CreateRecordingForm
                        key={showFormModal ? "open" : "closed"}
                        onSubmit={handleSubmit}
                        onCancel={() => { if (!loading) setShowFormModal(false); }}
                        loading={loading}
                        disabled={loading}
                        error={error}
                        validationErrors={validationErrors}
                    />
                    {loading && (
                        <div className="mt-3">
                            <p className="text-muted small">{t("pages.admin.recordings.upload_modal.description")}</p>
                            <ProgressBar animated now={uploadProgress} label={`${uploadProgress}%`} />
                        </div>
                    )}
                </VHModal.Body>
            </VHModal>

            <VHModal
                show={editingRecording !== null}
                backdrop={updateLoading ? "static" : true}
                keyboard={!updateLoading}
                onHide={handleCloseEdit}
                centered
            >
                <VHModal.Header closeButton={!updateLoading}>
                    <VHModal.Title>{t("pages.admin.recordings.edit_modal.title")}</VHModal.Title>
                </VHModal.Header>
                <VHModal.Body>
                    {editingRecording && (
                        <EditRecordingForm
                            key={editingRecording.Id}
                            recording={editingRecording}
                            onSubmit={handleEditSubmit}
                            onCancel={handleCloseEdit}
                            loading={updateLoading}
                            error={updateError}
                            validationErrors={updateValidationErrors}
                        />
                    )}
                </VHModal.Body>
            </VHModal>

            <Container fluid className="py-4 py-md-5 recordings-page">
                <section className="vh-surface-card mb-4 recordings-page__header">
                    <div className="recordings-page__header-content">
                        <div>
                            <h1>{t("pages.admin.recordings.title")}</h1>
                            <p>{t("pages.admin.recordings.description")}</p>
                        </div>
                        <PrimaryButton
                            label={t("pages.admin.recordings.new_recording_button")}
                            onClick={() => {
                                resetUploadState();
                                setShowFormModal(true);
                            }}
                        />
                    </div>
                </section>

                <Row className="g-4">
                    <Col lg={12}>
                        <RecordingList
                            recordings={recordings}
                            loading={listLoading}
                            error={listError}
                            deleteLoading={deleteLoading}
                            toggleLoading={toggleLoading}
                            onEdit={handleOpenEdit}
                            onDelete={handleDelete}
                            onToggleStatus={handleToggleStatus}
                        />
                    </Col>
                </Row>
            </Container>
        </>
    );
}
