import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Col, Container, Row } from "react-bootstrap";
import VHModal from "@core/Presentation/Components/molecules/VHModal/VHModal";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import ConfirmationModal from "@core/Presentation/Components/molecules/ConfirmationModal/ConfirmationModal";
import { useTranslation } from "react-i18next";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import { CreateEventEntity } from "@events/Domain/Entities/CreateEventEntity";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { UpdateEventEntity } from "@events/Domain/Entities/UpdateEventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import UseCreateEvent from "@events/Admin/Presentation/Hooks/UseCreateEvent";
import UseGetEvents, { EVENTS_QUERY_KEY } from "@events/Admin/Presentation/Hooks/UseGetEvents";
import UseDeleteEvent from "@events/Admin/Presentation/Hooks/UseDeleteEvent";
import UseToggleEventStatus from "@events/Admin/Presentation/Hooks/UseToggleEventStatus";
import UseUpdateEvent from "@events/Admin/Presentation/Hooks/UseUpdateEvent";
import CreateEventForm from "@events/Admin/Presentation/Components/CreateEventForm/CreateEventForm";
import EditEventForm from "@events/Admin/Presentation/Components/EditEventForm/EditEventForm";
import EventList from "@events/Admin/Presentation/Components/EventList/EventList";
import "./EventsPage.scss";

export default function EventsPage() {
    const { t } = useTranslation();
    const { ShowNotification } = UseToast();
    const queryClient = useQueryClient();
    const {
        CreateEvent,
        createdId,
        loading,
        error,
        validationErrors,
        reset: resetCreateState,
    } = UseCreateEvent();
    const { events, loading: listLoading, error: listError } = UseGetEvents();
    const { DeleteEvent, loading: deleteLoading } = UseDeleteEvent();
    const { ToggleStatus, loading: toggleLoading } = UseToggleEventStatus();
    const {
        UpdateEvent,
        Reset: resetUpdateState,
        loading: updateLoading,
        error: updateError,
        validationErrors: updateValidationErrors,
    } = UseUpdateEvent();
    const [showFormModal, setShowFormModal] = useState(false);
    const [editingEvent, setEditingEvent] = useState<EventEntity | null>(null);
    const [toggleConfirmation, setToggleConfirmation] = useState<{ id: string; activate: boolean } | null>(null);
    const pendingEventRef = useRef<CreateEventEntity | null>(null);

    useEffect(() => {
        if (!createdId) return;
        setShowFormModal(false);
        const submitted = pendingEventRef.current;
        if (submitted) {
            const newEvent: EventEntity = {
                EventID: createdId,
                EventName: submitted.EventName,
                EventDescription: submitted.EventDescription,
                EventDateUtc: submitted.EventDate,
                Duration: submitted.Duration,
                EventTimezone: submitted.EventTimezone,
                IsActive: true,
            };
            queryClient.setQueryData<EventEntity[]>(EVENTS_QUERY_KEY, (prev) => [
                newEvent,
                ...(prev ?? []).filter((e) => e.EventID !== createdId),
            ]);
            pendingEventRef.current = null;
        }
        ShowNotification(
            t("pages.admin.events.messages.success_title"),
            t("pages.admin.events.messages.success_content"),
            NotificationVariant.Success,
        );
    }, [createdId, queryClient, ShowNotification, t]);

    useEffect(() => {
        if (!error) return;
        ShowNotification(
            t("pages.admin.events.messages.error_title"),
            t(`errors.events.${error}`),
            NotificationVariant.Error,
        );
    }, [error, ShowNotification, t]);

    const handleSubmit = async (data: CreateEventEntity): Promise<void> => {
        pendingEventRef.current = data;
        await CreateEvent(data);
    };

    const handleOpenEdit = (event: EventEntity): void => {
        resetUpdateState();
        setEditingEvent(event);
    };

    const handleCloseEdit = (): void => {
        if (updateLoading) return;
        resetUpdateState();
        setEditingEvent(null);
    };

    const handleEditSubmit = async (data: UpdateEventEntity): Promise<void> => {
        const result = await UpdateEvent(data);
        if (result.ok) {
            resetUpdateState();
            setEditingEvent(null);
            ShowNotification(
                t("pages.admin.events.edit_modal.success_title"),
                t("pages.admin.events.edit_modal.success_content"),
                NotificationVariant.Success,
            );
        } else if (result.error) {
            ShowNotification(
                t("pages.admin.events.messages.error_title"),
                t(`errors.events.${result.error}`),
                NotificationVariant.Error,
            );
        }
    };

    const handleDelete = async (id: string): Promise<void> => {
        if (!window.confirm(t("pages.admin.events.list.delete_confirm"))) return;
        const success = await DeleteEvent(id);
        if (success) {
            ShowNotification(
                t("pages.admin.events.list.delete_success_title"),
                t("pages.admin.events.list.delete_success_content"),
                NotificationVariant.Success,
            );
        } else {
            ShowNotification(
                t("pages.admin.events.messages.error_title"),
                t(`errors.events.${EventsErrors.DELETE_FAILED}`),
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
                t("pages.admin.events.list.toggle_success_title"),
                t("pages.admin.events.list.toggle_success_content"),
                NotificationVariant.Success,
            );
        } else {
            ShowNotification(
                t("pages.admin.events.messages.error_title"),
                t(`errors.events.${EventsErrors.TOGGLE_STATUS_FAILED}`),
                NotificationVariant.Error,
            );
        }
    };

    return (
        <>
            <ConfirmationModal
                show={toggleConfirmation !== null}
                title={toggleConfirmation?.activate
                    ? t("pages.admin.events.activation_modal.activate_title")
                    : t("pages.admin.events.activation_modal.deactivate_title")}
                description={toggleConfirmation?.activate
                    ? t("pages.admin.events.list.activate_confirm")
                    : t("pages.admin.events.list.deactivate_confirm")}
                confirmLabel={toggleConfirmation?.activate
                    ? t("pages.admin.events.list.activate_button")
                    : t("pages.admin.events.list.deactivate_button")}
                cancelLabel={t("pages.admin.events.activation_modal.cancel_button")}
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
                    <VHModal.Title>{t("pages.admin.events.form.title")}</VHModal.Title>
                </VHModal.Header>
                <VHModal.Body>
                    <CreateEventForm
                        key={showFormModal ? "open" : "closed"}
                        onSubmit={handleSubmit}
                        onCancel={() => { if (!loading) setShowFormModal(false); }}
                        loading={loading}
                        disabled={loading}
                        error={error}
                        validationErrors={validationErrors}
                    />
                </VHModal.Body>
            </VHModal>

            <VHModal
                show={editingEvent !== null}
                backdrop={updateLoading ? "static" : true}
                keyboard={!updateLoading}
                onHide={handleCloseEdit}
                centered
            >
                <VHModal.Header closeButton={!updateLoading}>
                    <VHModal.Title>{t("pages.admin.events.edit_modal.title")}</VHModal.Title>
                </VHModal.Header>
                <VHModal.Body>
                    {editingEvent && (
                        <EditEventForm
                            key={editingEvent.EventID}
                            event={editingEvent}
                            onSubmit={handleEditSubmit}
                            onCancel={handleCloseEdit}
                            loading={updateLoading}
                            error={updateError}
                            validationErrors={updateValidationErrors}
                        />
                    )}
                </VHModal.Body>
            </VHModal>

            <Container fluid className="py-4 py-md-5 events-page">
                <section className="vh-surface-card mb-4 events-page__header">
                    <div className="events-page__header-content">
                        <div>
                            <h1>{t("pages.admin.events.title")}</h1>
                            <p>{t("pages.admin.events.description")}</p>
                        </div>
                        <PrimaryButton
                            label={t("pages.admin.events.new_event_button")}
                            onClick={() => {
                                resetCreateState();
                                setShowFormModal(true);
                            }}
                        />
                    </div>
                </section>

                <Row className="g-4">
                    <Col lg={12}>
                        <EventList
                            events={events}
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
