import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import CreateBundleForm, {
  BundleCatalogOption,
} from "@catalog/Admin/Presentation/Components/CreateBundleForm/CreateBundleForm";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, params?: Record<string, unknown>) => {
      if (!params) return key;
      return `${key}:${JSON.stringify(params)}`;
    },
  }),
}));

describe("CreateBundleForm", () => {
  const options: BundleCatalogOption[] = [
    {
      ReferenceID: "rec-1",
      ProductType: "digitalRecording",
      Name: "Meditacion Lunar",
      Category: "recordings",
    },
    {
      ReferenceID: "evt-1",
      ProductType: "event",
      Name: "Circulo de Sonido",
      Category: "events",
    },
    {
      ReferenceID: "plan-1",
      ProductType: "subscriptionPlan",
      Name: "Suscripcion Esencial",
      Category: "subscription_plans",
    },
  ];

  const renderForm = (overrides?: Partial<React.ComponentProps<typeof CreateBundleForm>>) => {
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    const onCancel = jest.fn();

    render(
      <MemoryRouter>
        <CreateBundleForm
          options={options}
          onSubmit={onSubmit}
          onCancel={onCancel}
          loading={false}
          validationErrors={{}}
          {...overrides}
        />
      </MemoryRouter>,
    );

    return { onSubmit, onCancel };
  };

  it("filters catalog options by category pill and instant search with clear button", async () => {
    const user = userEvent.setup();
    renderForm();

    const catalogRegion = screen.getByRole("region", {
      name: "pages.admin.bundles.form.search_placeholder",
    });

    expect(within(catalogRegion).getByText("Meditacion Lunar")).toBeInTheDocument();
    expect(within(catalogRegion).getByText("Circulo de Sonido")).toBeInTheDocument();
    expect(within(catalogRegion).getByText("Suscripcion Esencial")).toBeInTheDocument();

    const eventsFilter = screen.getByRole("button", {
      name: /pages\.admin\.bundles\.categories\.events/i,
    });
    await user.click(eventsFilter);

    expect(within(catalogRegion).queryByText("Meditacion Lunar")).not.toBeInTheDocument();
    expect(within(catalogRegion).getByText("Circulo de Sonido")).toBeInTheDocument();
    expect(within(catalogRegion).queryByText("Suscripcion Esencial")).not.toBeInTheDocument();

    const allFilter = screen.getByRole("button", {
      name: /pages\.admin\.bundles\.form\.all_categories/i,
    });
    await user.click(allFilter);

    const searchInput = screen.getByRole("searchbox", {
      name: "pages.admin.bundles.form.search_placeholder",
    });
    await user.type(searchInput, "Lunar");

    expect(within(catalogRegion).getByText("Meditacion Lunar")).toBeInTheDocument();
    expect(within(catalogRegion).queryByText("Circulo de Sonido")).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "pages.admin.bundles.form.clear_search" }),
    );
    expect(within(catalogRegion).getByText("Circulo de Sonido")).toBeInTheDocument();
  });

  it("adds items in one click without duplicates, adjusts quantity with stepper, and removes items", async () => {
    const user = userEvent.setup();
    renderForm();

    const catalogRegion = screen.getByRole("region", {
      name: "pages.admin.bundles.form.search_placeholder",
    });

    const addButtons = within(catalogRegion).getAllByRole("button", {
      name: "pages.admin.bundles.form.add_button",
    });
    await user.click(addButtons[0]); // Meditacion Lunar
    await user.click(addButtons[1]); // Circulo de Sonido

    // Added item switches to added state and toggling it removes instead of duplicating
    const addedButtons = within(catalogRegion).getAllByRole("button", {
      name: "pages.admin.bundles.form.added_button",
    });
    expect(addedButtons).toHaveLength(2);

    // Clicking added button in catalog removes Circulo de Sonido
    await user.click(addedButtons[1]);
    expect(
      within(catalogRegion).getAllByRole("button", { name: "pages.admin.bundles.form.added_button" }),
    ).toHaveLength(1);

    // Stepper adjustments for Meditacion Lunar
    const decreaseButton = screen.getByRole("button", {
      name: 'pages.admin.bundles.form.decrease_quantity:{"name":"Meditacion Lunar"}',
    });
    const increaseButton = screen.getByRole("button", {
      name: 'pages.admin.bundles.form.increase_quantity:{"name":"Meditacion Lunar"}',
    });
    const quantityInput = screen.getByRole("spinbutton", {
      name: "pages.admin.bundles.form.quantity · Meditacion Lunar",
    });

    expect(decreaseButton).toBeDisabled();
    expect(quantityInput).toHaveValue(1);

    await user.click(increaseButton);
    expect(quantityInput).toHaveValue(2);
    expect(decreaseButton).toBeEnabled();

    await user.click(decreaseButton);
    expect(quantityInput).toHaveValue(1);

    // Remove via selected panel remove button
    await user.click(
      screen.getByRole("button", {
        name: "pages.admin.bundles.form.remove_component · Meditacion Lunar",
      }),
    );
    expect(
      screen.getByText("pages.admin.bundles.form.empty_selected"),
    ).toBeInTheDocument();
  });

  it("selects currency via pill and submits the expected CreateBundleEntity payload", async () => {
    const user = userEvent.setup();
    const { onSubmit, onCancel } = renderForm();

    await user.type(
      screen.getByLabelText(/pages\.admin\.bundles\.form\.name/i),
      "  Pack Armonia  ",
    );
    await user.type(
      screen.getByLabelText(/pages\.admin\.bundles\.form\.description/i),
      "  Incluye meditaciones y eventos  ",
    );
    await user.type(
      screen.getByLabelText(/pages\.admin\.bundles\.form\.price/i),
      "49.5",
    );

    const usdPill = screen.getByRole("button", { name: "USD" });
    await user.click(usdPill);
    expect(usdPill).toHaveAttribute("aria-pressed", "true");

    const catalogRegion = screen.getByRole("region", {
      name: "pages.admin.bundles.form.search_placeholder",
    });
    const addButtons = within(catalogRegion).getAllByRole("button", {
      name: "pages.admin.bundles.form.add_button",
    });
    await user.click(addButtons[0]); // rec-1
    await user.click(addButtons[2]); // plan-1

    await user.click(
      screen.getByRole("button", {
        name: 'pages.admin.bundles.form.increase_quantity:{"name":"Meditacion Lunar"}',
      }),
    );

    await user.click(
      screen.getByRole("button", { name: "pages.admin.bundles.form.submit" }),
    );

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({
      Name: "Pack Armonia",
      Description: "Incluye meditaciones y eventos",
      Price: 49.5,
      Currency: "USD",
      Components: [
        { ReferenceID: "rec-1", ProductType: "digitalRecording", Quantity: 2 },
        { ReferenceID: "plan-1", ProductType: "subscriptionPlan", Quantity: 1 },
      ],
    });

    await user.click(
      screen.getByRole("button", { name: "pages.admin.bundles.form.cancel" }),
    );
    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});
