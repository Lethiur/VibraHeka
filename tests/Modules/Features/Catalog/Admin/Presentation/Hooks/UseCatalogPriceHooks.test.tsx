import { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import { ok } from "neverthrow";

jest.mock("@catalog/Admin/Composition/CatalogComposition", () => ({
  getSellableItemUseCase: { Execute: jest.fn() },
  createPriceUseCase: { Execute: jest.fn() },
  togglePriceActiveUseCase: { Execute: jest.fn() },
}));

import CreatePriceContext from "@catalog/Admin/Presentation/Context/CreatePriceContext";
import TogglePriceContext from "@catalog/Admin/Presentation/Context/TogglePriceContext";
import { ICreatePriceUseCase } from "@catalog/Admin/Application/UseCases/CreatePrice/ICreatePriceUseCase";
import { ITogglePriceActiveUseCase } from "@catalog/Admin/Application/UseCases/TogglePriceActive/ITogglePriceActiveUseCase";
import UseCreatePrice from "@catalog/Admin/Presentation/Hooks/UseCreatePrice";
import { SELLABLE_ITEM_QUERY_KEY } from "@catalog/Admin/Presentation/Hooks/UseGetSellableItem";
import UseTogglePriceActive from "@catalog/Admin/Presentation/Hooks/UseTogglePriceActive";
import { SellableItemEntity } from "@catalog/Domain/Entities/SellableItemEntity";
import { PriceKind } from "@catalog/Domain/Enums/PriceKind";
import { SellableItemType } from "@catalog/Domain/Enums/SellableItemType";

describe("Catalog price mutation hooks cache updates", () => {
  const refId = "ref-item-1";

  const createInitialItem = (): SellableItemEntity => ({
    SellableItemID: "sellable-1",
    Type: SellableItemType.Recording,
    ReferenceID: refId,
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
    ],
  });

  it("UseCreatePrice marks all existing cached prices inactive when adding the new active price", async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    queryClient.setQueryData(SELLABLE_ITEM_QUERY_KEY(refId), createInitialItem());

    const createPriceUseCase: ICreatePriceUseCase = {
      Execute: jest.fn(async (data) =>
        ok({
          SellableItemPriceID: "price-44",
          SellableItemID: data.ReferenceID,
          Amount: data.Amount,
          Currency: data.Currency,
          Kind: data.Kind,
          BillingInterval: data.BillingInterval,
          ExternalProductID: "",
          ExternalPriceID: "",
          IsActive: true,
        }),
      ),
    };

    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>
        <CreatePriceContext.Provider value={createPriceUseCase}>{children}</CreatePriceContext.Provider>
      </QueryClientProvider>
    );

    const { result } = renderHook(() => UseCreatePrice(refId), { wrapper });

    await act(async () => {
      await result.current.CreatePrice({
        ReferenceID: "sellable-1",
        Amount: 44,
        Currency: "EUR",
        Kind: PriceKind.OneTime,
      });
    });

    const cached = queryClient.getQueryData<SellableItemEntity>(SELLABLE_ITEM_QUERY_KEY(refId));
    expect(cached?.Prices).toHaveLength(2);
    expect(cached?.Prices.find((p) => p.SellableItemPriceID === "price-15")?.IsActive).toBe(false);
    expect(cached?.Prices.find((p) => p.SellableItemPriceID === "price-44")?.IsActive).toBe(true);
  });

  it("UseTogglePriceActive sets only the activated price as active in cache", async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const initial = createInitialItem();
    initial.Prices.push({
      SellableItemPriceID: "price-44",
      SellableItemID: "sellable-1",
      Amount: 44,
      Currency: "EUR",
      Kind: PriceKind.OneTime,
      ExternalProductID: "",
      ExternalPriceID: "",
      IsActive: true, // simulates corrupted dual-active state
    });
    queryClient.setQueryData(SELLABLE_ITEM_QUERY_KEY(refId), initial);

    const togglePriceActiveUseCase: ITogglePriceActiveUseCase = {
      Execute: jest.fn(async () => ok(undefined)),
    };

    const wrapper = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>
        <TogglePriceContext.Provider value={togglePriceActiveUseCase}>{children}</TogglePriceContext.Provider>
      </QueryClientProvider>
    );

    const { result } = renderHook(() => UseTogglePriceActive(refId), { wrapper });

    await act(async () => {
      await result.current.TogglePrice("price-15", "sellable-1");
    });

    const cached = queryClient.getQueryData<SellableItemEntity>(SELLABLE_ITEM_QUERY_KEY(refId));
    expect(cached?.Prices.find((p) => p.SellableItemPriceID === "price-15")?.IsActive).toBe(true);
    expect(cached?.Prices.find((p) => p.SellableItemPriceID === "price-44")?.IsActive).toBe(false);
  });
});
