import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ok } from "neverthrow";

jest.mock("@catalog/Admin/Composition/CatalogComposition", () => ({
  getSellableItemUseCase: { Execute: jest.fn() },
  createPriceUseCase: { Execute: jest.fn() },
  togglePriceActiveUseCase: { Execute: jest.fn() },
}));

import ToastContext from "@core/Presentation/Context/ToastContext";
import CreatePriceContext from "@catalog/Admin/Presentation/Context/CreatePriceContext";
import GetSellableItemContext from "@catalog/Admin/Presentation/Context/GetSellableItemContext";
import TogglePriceContext from "@catalog/Admin/Presentation/Context/TogglePriceContext";
import { ICreatePriceUseCase } from "@catalog/Admin/Application/UseCases/CreatePrice/ICreatePriceUseCase";
import { IGetSellableItemUseCase } from "@catalog/Admin/Application/UseCases/GetSellableItem/IGetSellableItemUseCase";
import { ITogglePriceActiveUseCase } from "@catalog/Admin/Application/UseCases/TogglePriceActive/ITogglePriceActiveUseCase";
import { SELLABLE_ITEM_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetSellableItem";
import ProductInfoPage from "@catalog/Admin/Presentation/Pages/ProductInfoPage";
import { SellableItemEntity } from "@catalog/Domain/Entities/SellableItemEntity";
import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";
import { PriceKind } from "@catalog/Domain/Enums/PriceKind";
import { SellableItemType } from "@catalog/Domain/Enums/SellableItemType";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("ProductInfoPage", () => {
  const createQueryClient = () =>
    new QueryClient({
      defaultOptions: {
        queries: { retry: false },
      },
    });

  const renderPage = (
    initialItem: SellableItemEntity,
    options?: {
      syncServerStateOnMutation?: boolean;
    },
  ) => {
    const syncServerStateOnMutation = options?.syncServerStateOnMutation ?? false;
    let serverItem: SellableItemEntity = {
      ...initialItem,
      Prices: initialItem.Prices.map((p) => ({ ...p })),
    };

    const queryClient = createQueryClient();
    const showNotification = jest.fn();

    const getSellableItemUseCase: IGetSellableItemUseCase = {
      Execute: jest.fn(async () => ok({
        ...serverItem,
        Prices: serverItem.Prices.map((p) => ({ ...p })),
      })),
    };

    const createPriceUseCase: ICreatePriceUseCase = {
      Execute: jest.fn(async (data) => {
        const created = {
          SellableItemPriceID: "price-44",
          SellableItemID: data.ReferenceID,
          Amount: data.Amount,
          Currency: data.Currency,
          Kind: data.Kind,
          BillingInterval: data.BillingInterval,
          ExternalProductID: "",
          ExternalPriceID: "",
          IsActive: true,
        };
        if (syncServerStateOnMutation) {
          serverItem = {
            ...serverItem,
            Prices: [...serverItem.Prices.map((p) => ({ ...p, IsActive: false })), created],
          };
        }
        return ok(created);
      }),
    };

    const togglePriceActiveUseCase: ITogglePriceActiveUseCase = {
      Execute: jest.fn(async (priceId) => {
        if (syncServerStateOnMutation) {
          serverItem = {
            ...serverItem,
            Prices: serverItem.Prices.map((p) => ({
              ...p,
              IsActive: p.SellableItemPriceID === priceId,
            })),
          };
        }
        return ok(undefined);
      }),
    };

    render(
      <QueryClientProvider client={queryClient}>
        <ToastContext.Provider value={{ ShowNotification: showNotification }}>
          <GetSellableItemContext.Provider value={getSellableItemUseCase}>
            <CreatePriceContext.Provider value={createPriceUseCase}>
              <TogglePriceContext.Provider value={togglePriceActiveUseCase}>
                <MemoryRouter initialEntries={[`/admin/catalog/${initialItem.ReferenceID}`]}>
                  <Routes>
                    <Route path="/admin/catalog/:refId" element={<ProductInfoPage />} />
                  </Routes>
                </MemoryRouter>
              </TogglePriceContext.Provider>
            </CreatePriceContext.Provider>
          </GetSellableItemContext.Provider>
        </ToastContext.Provider>
      </QueryClientProvider>,
    );

    return {
      queryClient,
      showNotification,
      getSellableItemUseCase,
      createPriceUseCase,
      togglePriceActiveUseCase,
    };
  };

  it("deactivates previous active prices in cache immediately when creating a new price and enables activating the old one", async () => {
    const user = userEvent.setup();
    const initialItem: SellableItemEntity = {
      SellableItemID: "sellable-1",
      Type: SellableItemType.Recording,
      ReferenceID: "ref-meditacion-2",
      Name: "Sesion de meditacion2",
      IsActive: true,
      Prices: [
        {
          SellableItemPriceID: "price-15",
          SellableItemID: "sellable-1",
          Amount: 15,
          Currency: "EUR",
          Kind: PriceKind.Recurring,
          BillingInterval: BillingInterval.Month,
          ExternalProductID: "ext-prod",
          ExternalPriceID: "ext-price-15",
          IsActive: true,
        },
      ],
    };

    const { queryClient, createPriceUseCase, togglePriceActiveUseCase } = renderPage(initialItem, {
      syncServerStateOnMutation: true,
    });

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Sesion de meditacion2" })).toBeInTheDocument();
    });

    // Open modal and create new 44 EUR OneTime price
    await user.click(screen.getByRole("button", { name: "pages.admin.catalog.add_price" }));
    const amountInput = screen.getByLabelText("pages.admin.catalog.form.amount");
    await user.type(amountInput, "44");
    await user.click(screen.getByRole("button", { name: "pages.admin.catalog.form.submit" }));

    await waitFor(() => {
      expect(createPriceUseCase.Execute).toHaveBeenCalledWith({
        ReferenceID: "sellable-1",
        Amount: 44,
        Currency: "EUR",
        Kind: PriceKind.OneTime,
        BillingInterval: undefined,
      });
    });

    await waitFor(() => {
      const cached = queryClient.getQueryData<SellableItemEntity>(
        SELLABLE_ITEM_QUERY_KEY("ref-meditacion-2"),
      );
      expect(cached?.Prices).toHaveLength(2);
      expect(cached?.Prices.find((p) => p.SellableItemPriceID === "price-15")?.IsActive).toBe(false);
      expect(cached?.Prices.find((p) => p.SellableItemPriceID === "price-44")?.IsActive).toBe(true);
    });

    const rows = screen.getAllByRole("row").slice(1); // skip header
    expect(rows).toHaveLength(2);

    // 15 EUR row is now Inactivo and displays the Activar button
    expect(within(rows[0]).getByText("15")).toBeInTheDocument();
    expect(within(rows[0]).getByText("pages.admin.catalog.table.inactive")).toBeInTheDocument();
    const activateButton = within(rows[0]).getByRole("button", {
      name: "pages.admin.catalog.table.activate",
    });

    // 44 EUR row is the sole Activo row and has no Activar button
    expect(within(rows[1]).getByText("44")).toBeInTheDocument();
    expect(within(rows[1]).getByText("pages.admin.catalog.table.active")).toBeInTheDocument();
    expect(
      within(rows[1]).queryByRole("button", { name: "pages.admin.catalog.table.activate" }),
    ).toBeNull();

    // Activate 15 EUR price back
    await user.click(activateButton);

    await waitFor(() => {
      expect(togglePriceActiveUseCase.Execute).toHaveBeenCalledWith("price-15", "sellable-1");
    });

    await waitFor(() => {
      expect(within(rows[0]).getByText("pages.admin.catalog.table.active")).toBeInTheDocument();
      expect(within(rows[1]).getByText("pages.admin.catalog.table.inactive")).toBeInTheDocument();
      expect(
        within(rows[1]).getByRole("button", { name: "pages.admin.catalog.table.activate" }),
      ).toBeInTheDocument();
    });
  });

  it("allows recovering when backend initially returns multiple active prices", async () => {
    const user = userEvent.setup();
    const corruptedItem: SellableItemEntity = {
      SellableItemID: "sellable-1",
      Type: SellableItemType.Recording,
      ReferenceID: "ref-corrupted",
      Name: "Sesion de meditacion2",
      IsActive: true,
      Prices: [
        {
          SellableItemPriceID: "price-15",
          SellableItemID: "sellable-1",
          Amount: 15,
          Currency: "EUR",
          Kind: PriceKind.OneTime,
          ExternalProductID: "",
          ExternalPriceID: "",
          IsActive: true,
        },
        {
          SellableItemPriceID: "price-44",
          SellableItemID: "sellable-1",
          Amount: 44,
          Currency: "EUR",
          Kind: PriceKind.OneTime,
          ExternalProductID: "",
          ExternalPriceID: "",
          IsActive: true,
        },
      ],
    };

    const { togglePriceActiveUseCase } = renderPage(corruptedItem, {
      syncServerStateOnMutation: true,
    });

    await waitFor(() => {
      expect(screen.getAllByRole("button", { name: "pages.admin.catalog.table.activate" })).toHaveLength(2);
    });

    const rows = screen.getAllByRole("row").slice(1);
    await user.click(
      within(rows[1]).getByRole("button", { name: "pages.admin.catalog.table.activate" }),
    );

    await waitFor(() => {
      expect(togglePriceActiveUseCase.Execute).toHaveBeenCalledWith("price-44", "sellable-1");
    });

    await waitFor(() => {
      expect(within(rows[0]).getByText("pages.admin.catalog.table.inactive")).toBeInTheDocument();
      expect(within(rows[1]).getByText("pages.admin.catalog.table.active")).toBeInTheDocument();
      expect(screen.getAllByRole("button", { name: "pages.admin.catalog.table.activate" })).toHaveLength(1);
    });
  });
});
