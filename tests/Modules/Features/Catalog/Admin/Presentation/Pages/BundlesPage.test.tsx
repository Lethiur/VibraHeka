import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { err, ok } from "neverthrow";
import { MemoryRouter } from "react-router-dom";

jest.mock("@catalog/Admin/Composition/CatalogComposition", () => ({
  getBundlesUseCase: { Execute: jest.fn() },
  createBundleUseCase: { Execute: jest.fn() },
  updateBundleUseCase: { Execute: jest.fn() },
  toggleBundleVisibilityUseCase: { Execute: jest.fn() },
  deleteBundleUseCase: { Execute: jest.fn() },
}));

jest.mock("@catalog/Admin/Presentation/Hooks/UseBundleCatalogOptions", () => ({
  __esModule: true,
  default: () => ({
    options: [
      {
        ReferenceID: "rec-1",
        ProductType: "digitalRecording",
        Name: "Meditacion Lunar",
        Category: "recordings",
      },
    ],
    componentNames: new Map([["digitalRecording:rec-1", "Grabación · Meditacion Lunar"]]),
    sourcesLoading: false,
    sourcesError: null,
  }),
}));

import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import ToastContext from "@core/Presentation/Context/ToastContext";
import { IDeleteBundleUseCase } from "@catalog/Admin/Application/UseCases/DeleteBundle/IDeleteBundleUseCase";
import { IGetBundlesUseCase } from "@catalog/Admin/Application/UseCases/GetBundles/IGetBundlesUseCase";
import CreateBundleContext from "@catalog/Admin/Presentation/Context/CreateBundleContext";
import DeleteBundleContext from "@catalog/Admin/Presentation/Context/DeleteBundleContext";
import GetBundlesContext from "@catalog/Admin/Presentation/Context/GetBundlesContext";
import ToggleBundleVisibilityContext from "@catalog/Admin/Presentation/Context/ToggleBundleVisibilityContext";
import UpdateBundleContext from "@catalog/Admin/Presentation/Context/UpdateBundleContext";
import BundlesPage from "@catalog/Admin/Presentation/Pages/BundlesPage";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("BundlesPage", () => {
  const sampleBundle: BundleEntity = {
    BundleID: "bundle-1",
    Name: "Pack Armonia",
    Description: "Incluye meditaciones guiadas",
    IsActive: true,
    Components: [
      { ReferenceID: "rec-1", ProductType: "digitalRecording", Quantity: 1 },
    ],
  };

  const renderPage = (deleteResult: ReturnType<IDeleteBundleUseCase["Execute"]> = Promise.resolve(ok(undefined))) => {
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false },
      },
    });
    const showNotification = jest.fn();
    const getBundlesUseCase: IGetBundlesUseCase = {
      Execute: jest.fn().mockResolvedValue(ok([sampleBundle])),
    };
    const deleteBundleUseCase: IDeleteBundleUseCase = {
      Execute: jest.fn().mockImplementation(() => deleteResult),
    };

    render(
      <QueryClientProvider client={queryClient}>
        <ToastContext.Provider value={{ ShowNotification: showNotification }}>
          <GetBundlesContext.Provider value={getBundlesUseCase}>
            <CreateBundleContext.Provider value={{ Execute: jest.fn() }}>
              <UpdateBundleContext.Provider value={{ Execute: jest.fn() }}>
                <ToggleBundleVisibilityContext.Provider value={{ Execute: jest.fn() }}>
                  <DeleteBundleContext.Provider value={deleteBundleUseCase}>
                    <MemoryRouter>
                      <BundlesPage />
                    </MemoryRouter>
                  </DeleteBundleContext.Provider>
                </ToggleBundleVisibilityContext.Provider>
              </UpdateBundleContext.Provider>
            </CreateBundleContext.Provider>
          </GetBundlesContext.Provider>
        </ToastContext.Provider>
      </QueryClientProvider>,
    );

    return { showNotification, deleteBundleUseCase };
  };

  it("opens delete confirmation modal, calls DeleteBundle, and shows success notification", async () => {
    const user = userEvent.setup();
    const { showNotification, deleteBundleUseCase } = renderPage(Promise.resolve(ok(undefined)));

    await screen.findByText("Pack Armonia");

    await user.click(
      screen.getByRole("button", { name: "pages.admin.bundles.actions.delete" }),
    );

    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByText("pages.admin.bundles.delete_modal.title")).toBeInTheDocument();
    expect(within(dialog).getByText("pages.admin.bundles.delete_modal.confirm")).toBeInTheDocument();

    await user.click(
      within(dialog).getByRole("button", { name: "pages.admin.bundles.delete_modal.confirm_button" }),
    );

    await waitFor(() => {
      expect(deleteBundleUseCase.Execute).toHaveBeenCalledWith("bundle-1");
    });
    await waitFor(() => {
      expect(showNotification).toHaveBeenCalledWith(
        "pages.admin.bundles.messages.deleted",
        "pages.admin.bundles.messages.deleted",
        NotificationVariant.Success,
      );
    });
  });

  it("shows error notification when DeleteBundle fails", async () => {
    const user = userEvent.setup();
    const { showNotification, deleteBundleUseCase } = renderPage(
      Promise.resolve(err(CatalogErrors.DELETE_BUNDLE_FAILED)),
    );

    await screen.findByText("Pack Armonia");

    await user.click(
      screen.getByRole("button", { name: "pages.admin.bundles.actions.delete" }),
    );

    const dialog = await screen.findByRole("dialog");
    await user.click(
      within(dialog).getByRole("button", { name: "pages.admin.bundles.delete_modal.confirm_button" }),
    );

    await waitFor(() => {
      expect(deleteBundleUseCase.Execute).toHaveBeenCalledWith("bundle-1");
    });
    await waitFor(() => {
      expect(showNotification).toHaveBeenCalledWith(
        "pages.admin.bundles.messages.error_title",
        `errors.catalog.${CatalogErrors.DELETE_BUNDLE_FAILED}`,
        NotificationVariant.Error,
      );
    });
  });
});
