import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import EditBundleForm from "@catalog/Admin/Presentation/Components/EditBundleForm/EditBundleForm";
import { BundleCatalogOption } from "@catalog/Admin/Presentation/Components/CreateBundleForm/CreateBundleForm";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { BundleApplicationErrors } from "@catalog/Admin/Application/Errors/BundleApplicationErrors";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, params?: Record<string, unknown>) => {
      if (!params) return key;
      const { defaultValue: _defaultValue, ...rest } = params;
      return Object.keys(rest).length ? `${key}:${JSON.stringify(rest)}` : key;
    },
  }),
}));

describe("EditBundleForm", () => {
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

  const bundle: BundleEntity = {
    BundleID: "bundle-123",
    Name: "Pack Original",
    Description: "Descripcion original",
    IsActive: true,
    Components: [
      { ReferenceID: "rec-1", ProductType: "digitalRecording", Quantity: 2 },
    ],
  };

  const renderForm = (overrides?: Partial<React.ComponentProps<typeof EditBundleForm>>) => {
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    const onCancel = jest.fn();

    const utils = render(
      <MemoryRouter>
        <EditBundleForm
          bundle={bundle}
          options={options}
          onSubmit={onSubmit}
          onCancel={onCancel}
          loading={false}
          error={null}
          validationErrors={{}}
          {...overrides}
        />
      </MemoryRouter>,
    );

    return { ...utils, onSubmit, onCancel };
  };

  it("preloads bundle name, description, and components and submits updated UpdateBundleEntity", async () => {
    const user = userEvent.setup();
    const { onSubmit } = renderForm();

    const nameInput = screen.getByLabelText(/pages\.admin\.bundles\.form\.name/);
    expect(nameInput).toHaveValue("Pack Original");

    const descriptionInput = screen.getByLabelText(/pages\.admin\.bundles\.form\.description/);
    expect(descriptionInput).toHaveValue("Descripcion original");

    const quantityInput = screen.getByRole("spinbutton", {
      name: "pages.admin.bundles.form.quantity · Meditacion Lunar",
    });
    expect(quantityInput).toHaveValue(2);

    await user.clear(nameInput);
    await user.type(nameInput, "  Pack Renovado  ");
    await user.clear(descriptionInput);
    await user.type(descriptionInput, "  Descripcion renovada  ");

    const catalogRegion = screen.getByRole("region", {
      name: "pages.admin.bundles.form.search_placeholder",
    });
    const addButtons = within(catalogRegion).getAllByRole("button", {
      name: "pages.admin.bundles.form.add_button",
    });
    await user.click(addButtons[0]); // Circulo de Sonido (first non-added option)

    await user.click(
      screen.getByRole("button", {
        name: 'pages.admin.bundles.form.increase_quantity:{"name":"Meditacion Lunar"}',
      }),
    );

    await user.click(
      screen.getByRole("button", { name: "pages.admin.bundles.edit_modal.submit_button" }),
    );

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({
      BundleID: "bundle-123",
      Name: "Pack Renovado",
      Description: "Descripcion renovada",
      Components: [
        { ReferenceID: "rec-1", ProductType: "digitalRecording", Quantity: 3 },
        { ReferenceID: "evt-1", ProductType: "event", Quantity: 1 },
      ],
    });
  });

  it("displays validation/domain errors, triggers onCancel, and disables controls while loading", async () => {
    const user = userEvent.setup();
    const { onCancel, rerender } = renderForm({
      error: CatalogErrors.UPDATE_BUNDLE_FAILED,
      validationErrors: {
        Name: BundleApplicationErrors.NAME_REQUIRED,
        Description: BundleApplicationErrors.DESCRIPTION_REQUIRED,
        Components: BundleApplicationErrors.COMPONENTS_REQUIRED,
      },
    });

    const alerts = screen.getAllByRole("alert");
    expect(alerts[0]).toHaveTextContent(`errors.catalog.${CatalogErrors.UPDATE_BUNDLE_FAILED}`);
    expect(
      screen.getByText(`errors.catalog.bundle_validation.${BundleApplicationErrors.NAME_REQUIRED}`),
    ).toBeInTheDocument();
    expect(
      screen.getByText(`errors.catalog.bundle_validation.${BundleApplicationErrors.DESCRIPTION_REQUIRED}`),
    ).toBeInTheDocument();
    expect(
      screen.getByText(`errors.catalog.bundle_validation.${BundleApplicationErrors.COMPONENTS_REQUIRED}`),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "pages.admin.bundles.edit_modal.cancel_button" }),
    );
    expect(onCancel).toHaveBeenCalledTimes(1);

    rerender(
      <MemoryRouter>
        <EditBundleForm
          bundle={bundle}
          options={options}
          onSubmit={jest.fn()}
          onCancel={onCancel}
          loading={true}
          error={null}
          validationErrors={{}}
        />
      </MemoryRouter>,
    );

    expect(screen.getByLabelText(/pages\.admin\.bundles\.form\.name/)).toBeDisabled();
    expect(screen.getByLabelText(/pages\.admin\.bundles\.form\.description/)).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "pages.admin.bundles.edit_modal.submitting_button" }),
    ).toBeDisabled();
  });
});
