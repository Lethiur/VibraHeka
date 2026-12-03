import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import EditEventForm from "@events/Admin/Presentation/Components/EditEventForm/EditEventForm";
import { EventsApplicationErrors } from "@events/Admin/Application/Errors/EventsApplicationErrors";
import { EventEntity } from "@events/Domain/Entities/EventEntity";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";

jest.mock("react-i18next", () => ({
    useTranslation: () => ({
        t: (key: string) => key,
    }),
}));

describe("EditEventForm", () => {
    const sampleEvent: EventEntity = {
        EventID: "ev-123",
        EventName: "Círculo de Sonido",
        EventDescription: "Encuentro mensual de armonización",
        EventDateUtc: "2026-12-20T18:30:00.000Z",
        Duration: 75,
        EventTimezone: "Europe/Madrid",
        IsActive: true,
    };

    const renderForm = (
        overrides: Partial<React.ComponentProps<typeof EditEventForm>> = {}
    ) => {
        const onSubmit = jest.fn().mockResolvedValue(undefined);
        const onCancel = jest.fn();

        const utils = render(
            <MemoryRouter>
                <EditEventForm
                    event={sampleEvent}
                    onSubmit={onSubmit}
                    onCancel={onCancel}
                    loading={false}
                    error={null}
                    validationErrors={{}}
                    {...overrides}
                />
            </MemoryRouter>
        );

        return { ...utils, onSubmit, onCancel };
    };

    it("preloads event fields including custom timezone fallback option", () => {
        renderForm({
            event: {
                ...sampleEvent,
                EventTimezone: "Asia/Tokyo",
            },
        });

        expect(
            screen.getByLabelText(/pages\.admin\.events\.form\.name_label/)
        ).toHaveValue("Círculo de Sonido");
        expect(
            screen.getByLabelText(
                /pages\.admin\.events\.form\.description_label/
            )
        ).toHaveValue("Encuentro mensual de armonización");
        expect(
            screen.getByLabelText(/pages\.admin\.events\.form\.duration_label/)
        ).toHaveValue(75);
        expect(
            screen.getByLabelText(/pages\.admin\.events\.form\.timezone_label/)
        ).toHaveValue("Asia/Tokyo");
    });

    it("displays validation errors and Zoom domain error", () => {
        renderForm({
            error: EventsErrors.ZOOM_UPDATE_FAILED,
            validationErrors: {
                EventName: EventsApplicationErrors.NAME_REQUIRED,
                Duration: EventsApplicationErrors.DURATION_REQUIRED,
                EventTimezone: EventsApplicationErrors.TIMEZONE_REQUIRED,
            },
        });

        expect(screen.getByRole("alert")).toHaveTextContent(
            `errors.events.${EventsErrors.ZOOM_UPDATE_FAILED}`
        );
        expect(
            screen.getByText(
                `errors.events.${EventsApplicationErrors.NAME_REQUIRED}`
            )
        ).toBeInTheDocument();
        expect(
            screen.getByText(
                `errors.events.${EventsApplicationErrors.DURATION_REQUIRED}`
            )
        ).toBeInTheDocument();
        expect(
            screen.getByText(
                `errors.events.${EventsApplicationErrors.TIMEZONE_REQUIRED}`
            )
        ).toBeInTheDocument();
    });

    it("submits trimmed name/description, ISO date, integer duration, and timezone", async () => {
        const user = userEvent.setup();
        const { onSubmit } = renderForm();

        const nameInput = screen.getByLabelText(
            /pages\.admin\.events\.form\.name_label/
        );
        const descriptionInput = screen.getByLabelText(
            /pages\.admin\.events\.form\.description_label/
        );
        const dateInput = screen.getByLabelText(
            /pages\.admin\.events\.form\.date_label/
        );
        const durationInput = screen.getByLabelText(
            /pages\.admin\.events\.form\.duration_label/
        );
        const timezoneSelect = screen.getByLabelText(
            /pages\.admin\.events\.form\.timezone_label/
        );

        await user.clear(nameInput);
        await user.type(nameInput, "  Nuevo Evento  ");
        await user.clear(descriptionInput);
        await user.type(descriptionInput, "  Descripción actualizada  ");
        await user.clear(dateInput);
        await user.type(dateInput, "2026-12-25T10:15");
        await user.clear(durationInput);
        await user.type(durationInput, "90");
        await user.selectOptions(timezoneSelect, "UTC");

        await user.click(
            screen.getByRole("button", {
                name: "pages.admin.events.edit_modal.submit_button",
            })
        );

        expect(onSubmit).toHaveBeenCalledTimes(1);
        const submitted = onSubmit.mock.calls[0][0];
        expect(submitted.EventID).toBe("ev-123");
        expect(submitted.EventName).toBe("Nuevo Evento");
        expect(submitted.EventDescription).toBe("Descripción actualizada");
        expect(submitted.EventDate).toBe(
            new Date("2026-12-25T10:15").toISOString()
        );
        expect(submitted.Duration).toBe(90);
        expect(submitted.EventTimezone).toBe("UTC");
    });

    it("disables controls when loading and calls onCancel when cancel clicked", async () => {
        const user = userEvent.setup();
        const { onCancel, rerender } = renderForm();

        await user.click(
            screen.getByRole("button", {
                name: "pages.admin.events.edit_modal.cancel_button",
            })
        );
        expect(onCancel).toHaveBeenCalledTimes(1);

        rerender(
            <MemoryRouter>
                <EditEventForm
                    event={sampleEvent}
                    onSubmit={jest.fn()}
                    onCancel={onCancel}
                    loading={true}
                    error={null}
                    validationErrors={{}}
                />
            </MemoryRouter>
        );

        expect(
            screen.getByLabelText(/pages\.admin\.events\.form\.name_label/)
        ).toBeDisabled();
        expect(
            screen.getByRole("button", {
                name: "pages.admin.events.edit_modal.submitting_button",
            })
        ).toBeDisabled();
    });
});
