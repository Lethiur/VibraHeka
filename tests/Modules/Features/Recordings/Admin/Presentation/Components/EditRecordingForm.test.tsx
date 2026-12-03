import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import EditRecordingForm from "@recordings/Admin/Presentation/Components/EditRecordingForm/EditRecordingForm";
import { RecordingsApplicationErrors } from "@recordings/Admin/Application/Errors/RecordingsApplicationErrors";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@recordings/Domain/Enums/RecordingType";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";

jest.mock("react-i18next", () => ({
    useTranslation: () => ({
        t: (key: string) => key,
    }),
}));

describe("EditRecordingForm", () => {
    const sampleRecording: RecordingEntity = {
        Id: "rec-123",
        Name: "Meditación Inicial",
        Description: "Sesión de respiración consciente",
        Type: RecordingType.MEDITACION,
        Tier: RecordingTier.FREE,
        Created: "2026-01-01T00:00:00Z",
        IsActive: true,
    };

    const renderForm = (
        overrides: Partial<React.ComponentProps<typeof EditRecordingForm>> = {}
    ) => {
        const onSubmit = jest.fn().mockResolvedValue(undefined);
        const onCancel = jest.fn();

        const utils = render(
            <MemoryRouter>
                <EditRecordingForm
                    recording={sampleRecording}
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

    it("preloads existing recording values into form inputs", () => {
        renderForm();

        expect(
            screen.getByLabelText(/pages\.admin\.recordings\.form\.name_label/)
        ).toHaveValue("Meditación Inicial");
        expect(
            screen.getByLabelText(
                /pages\.admin\.recordings\.form\.description_label/
            )
        ).toHaveValue("Sesión de respiración consciente");
        expect(
            screen.getByLabelText(/pages\.admin\.recordings\.form\.type_label/)
        ).toHaveValue(String(RecordingType.MEDITACION));
        expect(
            screen.getByLabelText(/pages\.admin\.recordings\.form\.tier_label/)
        ).toHaveValue(String(RecordingTier.FREE));
    });

    it("displays validation errors and domain error message", () => {
        renderForm({
            error: RecordingsErrors.UPDATE_FAILED,
            validationErrors: {
                Name: RecordingsApplicationErrors.NAME_TOO_SHORT,
                Description: RecordingsApplicationErrors.DESCRIPTION_REQUIRED,
            },
        });

        expect(screen.getByRole("alert")).toHaveTextContent(
            `errors.recordings.${RecordingsErrors.UPDATE_FAILED}`
        );
        expect(
            screen.getByText(
                `errors.recordings.${RecordingsApplicationErrors.NAME_TOO_SHORT}`
            )
        ).toBeInTheDocument();
        expect(
            screen.getByText(
                `errors.recordings.${RecordingsApplicationErrors.DESCRIPTION_REQUIRED}`
            )
        ).toBeInTheDocument();
    });

    it("submits trimmed values and updated Type/Tier selections", async () => {
        const user = userEvent.setup();
        const { onSubmit } = renderForm();

        const nameInput = screen.getByLabelText(
            /pages\.admin\.recordings\.form\.name_label/
        );
        const descriptionInput = screen.getByLabelText(
            /pages\.admin\.recordings\.form\.description_label/
        );
        const typeSelect = screen.getByLabelText(
            /pages\.admin\.recordings\.form\.type_label/
        );
        const tierSelect = screen.getByLabelText(
            /pages\.admin\.recordings\.form\.tier_label/
        );

        await user.clear(nameInput);
        await user.type(nameInput, "  Taller Renovado  ");
        await user.clear(descriptionInput);
        await user.type(descriptionInput, "  Nueva descripción completa  ");
        await user.selectOptions(typeSelect, String(RecordingType.TALLER));
        await user.selectOptions(tierSelect, String(RecordingTier.PREMIUM));

        await user.click(
            screen.getByRole("button", {
                name: "pages.admin.recordings.edit_modal.submit_button",
            })
        );

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith({
            Id: "rec-123",
            Name: "Taller Renovado",
            Description: "Nueva descripción completa",
            Type: RecordingType.TALLER,
            Tier: RecordingTier.PREMIUM,
        });
    });

    it("invokes onCancel and disables inputs when loading", async () => {
        const user = userEvent.setup();
        const { onCancel, rerender } = renderForm();

        await user.click(
            screen.getByRole("button", {
                name: "pages.admin.recordings.edit_modal.cancel_button",
            })
        );
        expect(onCancel).toHaveBeenCalledTimes(1);

        rerender(
            <MemoryRouter>
                <EditRecordingForm
                    recording={sampleRecording}
                    onSubmit={jest.fn()}
                    onCancel={onCancel}
                    loading={true}
                    error={null}
                    validationErrors={{}}
                />
            </MemoryRouter>
        );

        expect(
            screen.getByLabelText(/pages\.admin\.recordings\.form\.name_label/)
        ).toBeDisabled();
        expect(
            screen.getByRole("button", {
                name: "pages.admin.recordings.edit_modal.submitting_button",
            })
        ).toBeDisabled();
    });
});
