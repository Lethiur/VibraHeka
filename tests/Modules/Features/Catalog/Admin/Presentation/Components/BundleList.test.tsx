import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import BundleList from "@catalog/Admin/Presentation/Components/BundleList/BundleList";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("BundleList", () => {
  const bundles: BundleEntity[] = [
    {
      BundleID: "bundle-1",
      Name: "Pack Armonia",
      Description: "Incluye sesiones y grabaciones",
      IsActive: true,
      Components: [
        { ReferenceID: "rec-1", ProductType: "digitalRecording", Quantity: 2 },
      ],
    },
    {
      BundleID: "bundle-2",
      Name: "Pack Calma",
      Description: "Programa completo mensual",
      IsActive: false,
      Components: [
        { ReferenceID: "evt-1", ProductType: "event", Quantity: 1 },
      ],
    },
  ];

  const componentNames = new Map<string, string>([
    ["digitalRecording:rec-1", "Grabación · Meditacion Lunar"],
    ["event:evt-1", "Evento · Circulo de Sonido"],
  ]);

  beforeEach(() => {
    mockNavigate.mockClear();
  });

  it("renders description column without price column and triggers edit, toggle, manage-prices, and delete actions", async () => {
    const user = userEvent.setup();
    const onEdit = jest.fn();
    const onRequestToggle = jest.fn();
    const onRequestDelete = jest.fn();

    render(
      <MemoryRouter>
        <BundleList
          bundles={bundles}
          componentNames={componentNames}
          loading={false}
          error={null}
          sourcesLoading={false}
          toggleLoading={false}
          deleteLoading={false}
          onEdit={onEdit}
          onRequestToggle={onRequestToggle}
          onRequestDelete={onRequestDelete}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("pages.admin.bundles.columns.description")).toBeInTheDocument();
    expect(screen.queryByText("pages.admin.bundles.columns.price")).not.toBeInTheDocument();
    expect(screen.getByText("Incluye sesiones y grabaciones")).toBeInTheDocument();
    expect(screen.getByText("Programa completo mensual")).toBeInTheDocument();

    const rows = screen.getAllByRole("row");
    const firstRow = rows[1];

    await user.click(within(firstRow).getByRole("button", { name: "pages.admin.bundles.actions.edit" }));
    expect(onEdit).toHaveBeenCalledWith(bundles[0]);

    await user.click(within(firstRow).getByRole("button", { name: "pages.admin.bundles.actions.deactivate" }));
    expect(onRequestToggle).toHaveBeenCalledWith(bundles[0], false);

    await user.click(within(firstRow).getByRole("button", { name: "pages.admin.bundles.actions.manage_prices" }));
    expect(mockNavigate).toHaveBeenCalledWith("/admin/catalog/bundle-1");

    await user.click(within(firstRow).getByRole("button", { name: "pages.admin.bundles.actions.delete" }));
    expect(onRequestDelete).toHaveBeenCalledWith(bundles[0]);

    const secondRow = rows[2];
    await user.click(within(secondRow).getByRole("button", { name: "pages.admin.bundles.actions.activate" }));
    expect(onRequestToggle).toHaveBeenCalledWith(bundles[1], true);
  });

  it("disables delete button and shows deleting label when deleteLoading is true", () => {
    render(
      <MemoryRouter>
        <BundleList
          bundles={[bundles[0]]}
          componentNames={componentNames}
          loading={false}
          error={null}
          sourcesLoading={false}
          toggleLoading={false}
          deleteLoading={true}
          onEdit={jest.fn()}
          onRequestToggle={jest.fn()}
          onRequestDelete={jest.fn()}
        />
      </MemoryRouter>,
    );

    const deletingButton = screen.getByRole("button", {
      name: "pages.admin.bundles.actions.deleting",
    });
    expect(deletingButton).toBeDisabled();
  });
});
