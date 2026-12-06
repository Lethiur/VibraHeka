import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import CreateEventForm from "@events/Admin/Presentation/Components/CreateEventForm/CreateEventForm";
import { EventsApplicationErrors } from "@events/Admin/Application/Errors/EventsApplicationErrors";
import { CurrencyIsoCode } from "@events/Domain/Enums/CurrencyIsoCode";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import { FormatPrice } from "@core/Utils/Utils";

jest.mock("react-i18next", () => ({
    useTranslation: () => ({
        t: (key: string, params?: Record<string, unknown>) => {
            if (!params) return key;
            return `${key}:${JSON.stringify(params)}`;
        },
    }),
}));

describe("CreateEventForm", () => {
    const renderForm = (
        overrides: Partial<React.ComponentProps<typeof CreateEventForm>> = {}
    ) => {
        const onSubmit = jest.fn().mockResolvedValue(undefined);
        const onCancel = jest.fn();

        const utils = render(
            <MemoryRouter>
                <CreateEventForm
                    onSubmit={onSubmit}
                    onCancel={onCancel}
                    loading={false}
                    disabled={false}
                    error={null}
                    validationErrors={{}}
                    {...overrides}
                />
            </MemoryRouter>
        );

        return { ...utils, onSubmit, onCancel };
    };

    it("fills fields, selects currency via SegmentedPillSelector, previews duration and price, and submits CreateEventEntity", async () => {
        const user = userEvent.setup();
        const { onSubmit } = renderForm();

        const nameInput = screen.getByLabelText(/pages\.admin\.events\.form\.name_label/);
        const descriptionInput = screen.getByLabelText(/pages\.admin\.events\.form\.description_label/);
        const dateInput = screen.getByLabelText(/pages\.admin\.events\.form\.date_label/);
        const durationInput = screen.getByLabelText(/pages\.admin\.events\.form\.duration_label/);
        const timezoneSelect = screen.getByLabelText(/pages\.admin\.events\.form\.timezone_label/);
        const priceInput = screen.getByLabelText(/pages\.admin\.events\.form\.price_label/);

        const eurPill = screen.getByRole("button", { name: CurrencyIsoCode.EUR });
        const usdPill = screen.getByRole("button", { name: CurrencyIsoCode.USD });
        expect(eurPill).toHaveAttribute("aria-pressed", "true");

        await user.type(nameInput, "  Encuentro de Sanación  ");
        await user.type(descriptionInput, "  Sesión grupal guiada  ");
        await user.type(dateInput, "2026-12-28T19:00");
        await user.type(durationInput, "90");
        await user.selectOptions(timezoneSelect, "UTC");
        await user.type(priceInput, "35.5");
        await user.click(usdPill);

        expect(usdPill).toHaveAttribute("aria-pressed", "true");
        expect(
            screen.getByText('pages.admin.events.form.duration_summary:{"minutes":90}')
        ).toBeInTheDocument();
        expect(
            screen.getByText(FormatPrice(35.5, CurrencyIsoCode.USD).replace(/\s+/g, " "))
        ).toBeInTheDocument();

        await user.click(
            screen.getByRole("button", { name: "pages.admin.events.form.submit_button" })
        );

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith({
            EventName: "Encuentro de Sanación",
            EventDescription: "Sesión grupal guiada",
            EventDate: "2026-12-28T19:00",
            Duration: 90,
            EventTimezone: "UTC",
            Price: 35.5,
            CurrencyCode: CurrencyIsoCode.USD,
        });
    });

    it("renders validation/domain errors, calls onCancel, and disables controls when disabled", async () => {
        const user = userEvent.setup();
        const { onCancel, rerender } = renderForm({
            error: EventsErrors.CREATE_FAILED,
            validationErrors: {
                EventName: EventsApplicationErrors.NAME_REQUIRED,
                Price: EventsApplicationErrors.PRICE_REQUIRED,
            },
        });

        expect(screen.getByRole("alert")).toHaveTextContent(`errors.events.${EventsErrors.CREATE_FAILED}`);
        expect(screen.getByText(`errors.events.${EventsApplicationErrors.NAME_REQUIRED}`)).toBeInTheDocument();
        expect(screen.getByText(`errors.events.${EventsApplicationErrors.PRICE_REQUIRED}`)).toBeInTheDocument();

        await user.click(
            screen.getByRole("button", { name: "pages.admin.events.form.cancel_button" })
        );
        expect(onCancel).toHaveBeenCalledTimes(1);

        rerender(
            <MemoryRouter>
                <CreateEventForm
                    onSubmit={jest.fn()}
                    onCancel={onCancel}
                    loading={true}
                    disabled={true}
                    error={null}
                    validationErrors={{}}
                />
            </MemoryRouter>
        );

        expect(screen.getByLabelText(/pages\.admin\.events\.form\.name_label/)).toBeDisabled();
        expect(
            screen.getByRole("button", { name: "pages.admin.events.form.submitting_button" })
        ).toBeDisabled();
    });
});
