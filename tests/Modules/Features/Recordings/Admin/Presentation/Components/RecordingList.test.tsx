import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { I18nextProvider } from "react-i18next";
import { MemoryRouter } from "react-router-dom";
import i18n from "@core/i18n/i18n";
import RecordingList from "@recordings/Admin/Presentation/Components/RecordingList/RecordingList";
import { RecordingEntity } from "@recordings/Domain/Entities/RecordingEntity";
import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@recordings/Domain/Enums/RecordingType";

describe("RecordingList", () => {
    const activeRecording: RecordingEntity = {
        Id: "rec-active",
        Name: "Meditación Activa",
        Description: "Descripción activa",
        Type: RecordingType.MEDITACION,
        Tier: RecordingTier.FREE,
        Created: "2026-01-01T00:00:00Z",
        IsActive: true,
    };

    const inactiveRecording: RecordingEntity = {
        Id: "rec-inactive",
        Name: "Taller Inactivo",
        Description: "Descripción inactiva",
        Type: RecordingType.TALLER,
        Tier: RecordingTier.PREMIUM,
        Created: "2026-01-02T00:00:00Z",
        IsActive: false,
    };

    const renderList = (
        overrides: Partial<React.ComponentProps<typeof RecordingList>> = {}
    ) => {
        const onEdit = jest.fn();
        const onDelete = jest.fn().mockResolvedValue(undefined);
        const onToggleStatus = jest.fn().mockResolvedValue(undefined);

        const utils = render(
            <I18nextProvider i18n={i18n}>
                <MemoryRouter>
                    <RecordingList
                        recordings={[activeRecording, inactiveRecording]}
                        loading={false}
                        error={null}
                        deleteLoading={false}
                        toggleLoading={false}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onToggleStatus={onToggleStatus}
                        {...overrides}
                    />
                </MemoryRouter>
            </I18nextProvider>
        );

        return { ...utils, onEdit, onDelete, onToggleStatus };
    };

    it("renders Desactivar for active recordings and Activar for inactive recordings, and calls onToggleStatus with (id, !IsActive)", async () => {
        const user = userEvent.setup();
        const { onToggleStatus } = renderList();

        const deactivateButton = screen.getByRole("button", { name: "Desactivar" });
        const activateButton = screen.getByRole("button", { name: "Activar" });

        expect(deactivateButton).toBeInTheDocument();
        expect(activateButton).toBeInTheDocument();

        await user.click(deactivateButton);
        expect(onToggleStatus).toHaveBeenNthCalledWith(1, "rec-active", false);

        await user.click(activateButton);
        expect(onToggleStatus).toHaveBeenNthCalledWith(2, "rec-inactive", true);
    });

    it("disables toggle buttons while toggleLoading is true", () => {
        renderList({ toggleLoading: true });

        expect(screen.getByRole("button", { name: "Desactivar" })).toBeDisabled();
        expect(screen.getByRole("button", { name: "Activar" })).toBeDisabled();
    });
});
