import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import PricesTable from "@catalog/Admin/Presentation/Components/PricesTable/PricesTable";
import { SellableItemPriceEntity } from "@catalog/Domain/Entities/SellableItemPriceEntity";
import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";
import { PriceKind } from "@catalog/Domain/Enums/PriceKind";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("PricesTable", () => {
  const buildPrice = (overrides: Partial<SellableItemPriceEntity> = {}): SellableItemPriceEntity => ({
    SellableItemPriceID: "price-1",
    SellableItemID: "prod-1",
    Amount: 15,
    Currency: "EUR",
    Kind: PriceKind.OneTime,
    BillingInterval: undefined,
    ExternalProductID: "",
    ExternalPriceID: "",
    IsActive: true,
    ...overrides,
  });

  it("renders active badge without activate button when only one price is active, and shows activate button for inactive rows", async () => {
    const user = userEvent.setup();
    const onActivate = jest.fn();

    render(
      <MemoryRouter>
        <PricesTable
          prices={[
            buildPrice({ SellableItemPriceID: "price-active", Amount: 44, IsActive: true }),
            buildPrice({
              SellableItemPriceID: "price-inactive",
              Amount: 15,
              Kind: PriceKind.Recurring,
              BillingInterval: BillingInterval.Month,
              IsActive: false,
            }),
          ]}
          loading={false}
          error={null}
          activationLoading={false}
          onActivate={onActivate}
        />
      </MemoryRouter>,
    );

    expect(screen.getAllByText("pages.admin.catalog.table.active")).toHaveLength(2); // header + 1 badge
    expect(screen.getAllByText("pages.admin.catalog.table.inactive")).toHaveLength(1);

    const activateButtons = screen.getAllByRole("button", { name: "pages.admin.catalog.table.activate" });
    expect(activateButtons).toHaveLength(1);

    await user.click(activateButtons[0]);
    expect(onActivate).toHaveBeenCalledWith("price-inactive", "prod-1");
  });

  it("exposes activate button on all rows when corrupted backend data contains multiple active prices", async () => {
    const user = userEvent.setup();
    const onActivate = jest.fn();

    render(
      <MemoryRouter>
        <PricesTable
          prices={[
            buildPrice({ SellableItemPriceID: "price-1", Amount: 15, IsActive: true, SellableItemID: "" }),
            buildPrice({ SellableItemPriceID: "price-2", Amount: 44, IsActive: true }),
          ]}
          sellableItemId="prod-fallback"
          loading={false}
          error={null}
          activationLoading={false}
          onActivate={onActivate}
        />
      </MemoryRouter>,
    );

    const activateButtons = screen.getAllByRole("button", { name: "pages.admin.catalog.table.activate" });
    expect(activateButtons).toHaveLength(2);

    await user.click(activateButtons[0]);
    expect(onActivate).toHaveBeenCalledWith("price-1", "prod-fallback");
  });

  it("renders error box when error is present", () => {
    render(
      <MemoryRouter>
        <PricesTable
          prices={[]}
          loading={false}
          error={CatalogErrors.FETCH_FAILED}
          activationLoading={false}
          onActivate={jest.fn()}
        />
      </MemoryRouter>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent(`errors.catalog.${CatalogErrors.FETCH_FAILED}`);
  });
});
