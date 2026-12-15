import { ReactNode } from "react";
import { err, ok } from "neverthrow";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AdminUsersPage from "@users/Presentation/pages/AdminUsers/AdminUsersPage";
import AdminUsersContext from "@users/Presentation/Context/AdminUsersContext";
import AdminUserSubscriptionContext from "@users/Presentation/Context/AdminUserSubscriptionContext";
import AdminUpdateUserSubscriptionContext from "@users/Presentation/Context/AdminUpdateUserSubscriptionContext";
import ToastContext from "@core/Presentation/Context/ToastContext";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { AdminUser, AdminUsersPage as AdminUsersPageModel } from "@users/Domain/Entities/AdminUser";
import { AdminUserSubscription } from "@users/Domain/Entities/AdminUserSubscription";
import IGetAdminUsersPageUseCase from "@users/Application/UseCases/GetAdminUsersPage/IGetAdminUsersPageUseCase";
import IGetAdminUserSubscriptionUseCase from "@users/Application/UseCases/GetAdminUserSubscription/IGetAdminUserSubscriptionUseCase";
import IAdminUpdateUserSubscriptionUseCase from "@users/Application/UseCases/AdminUpdateUserSubscription/IAdminUpdateUserSubscriptionUseCase";

jest.mock("@users/Domain/Composition/AdminUsersComposition", () => ({
    getAdminUsersPageUseCase: {},
    getAdminUserSubscriptionUseCase: {},
    adminUpdateUserSubscriptionUseCase: {},
}));

jest.mock("react-i18next", () => ({
    useTranslation: () => ({
        t: (key: string, values?: Record<string, string>) => {
            if (values?.name) return `${key} ${values.name}`;
            if (values?.error) return `${key}: ${values.error}`;
            if (key.startsWith("errors.")) return key.split(".").pop() ?? key;
            return key;
        },
    }),
}));

describe("AdminUsersPage", () => {
    it("lists users without fetching subscriptions, loads subscription on demand for selected user, and saves changes", async () => {
        const user = userEvent.setup();
        const firstUser: AdminUser = {
            Id: "u-1",
            Email: "ana@example.com",
            FirstName: "Ana",
            LastName: "Pérez",
            SubscriptionStatus: "active",
        };
        const noSubscriptionUser: AdminUser = {
            Id: "u-2",
            Email: "luis@example.com",
            FirstName: "Luis",
            LastName: "García",
            SubscriptionStatus: null,
        };
        const nextUser: AdminUser = {
            Id: "u-3",
            Email: "eva@example.com",
            FirstName: "Eva",
            LastName: "Soto",
            SubscriptionStatus: "trailing",
        };
        const pages: AdminUsersPageModel[] = [
            { Items: [firstUser, noSubscriptionUser], ContinuationToken: "cursor-one" },
            { Items: [], ContinuationToken: "cursor-two" },
            { Items: [nextUser], ContinuationToken: null },
        ];
        const listUseCase: IGetAdminUsersPageUseCase = {
            Execute: jest.fn(async (_limit, cursor) =>
                ok(cursor === undefined ? pages[0] : cursor === "cursor-one" ? pages[1] : pages[2])),
        };
        const subscription: AdminUserSubscription = {
            StartDate: "2026-01-01T00:00:00.000Z",
            EndDate: "2026-12-31T00:00:00.000Z",
            SubscriptionStatus: "active",
            OrderStatus: "Paid",
        };
        const subscriptionUseCase: IGetAdminUserSubscriptionUseCase = {
            Execute: jest.fn(async () => ok(subscription)),
        };
        const updateUseCase: IAdminUpdateUserSubscriptionUseCase = {
            Execute: jest.fn(async () => ok(undefined)),
        };
        const notify = jest.fn();
        const queryClient = new QueryClient({
            defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
        });

        function Wrapper({ children }: { children: ReactNode }) {
            return (
                <QueryClientProvider client={queryClient}>
                    <ToastContext.Provider value={{ ShowNotification: notify }}>
                        <AdminUsersContext.Provider value={listUseCase}>
                            <AdminUserSubscriptionContext.Provider value={subscriptionUseCase}>
                                <AdminUpdateUserSubscriptionContext.Provider value={updateUseCase}>
                                    <MemoryRouter>{children}</MemoryRouter>
                                </AdminUpdateUserSubscriptionContext.Provider>
                            </AdminUserSubscriptionContext.Provider>
                        </AdminUsersContext.Provider>
                    </ToastContext.Provider>
                </QueryClientProvider>
            );
        }

        render(<AdminUsersPage />, { wrapper: Wrapper });
        expect(await screen.findByText("ana@example.com")).toBeInTheDocument();
        expect(screen.getByText("luis@example.com")).toBeInTheDocument();
        expect(screen.getByText("pages.admin.users.no_subscription")).toBeInTheDocument();
        expect(screen.getByText("pages.admin.users.subscription_status.active")).toBeInTheDocument();

        // No N+1 subscription requests when listing users
        expect(subscriptionUseCase.Execute).toHaveBeenCalledTimes(0);

        await user.click(screen.getByRole("button", { name: "pages.admin.users.load_more" }));
        await waitFor(() => expect(listUseCase.Execute).toHaveBeenCalledWith(20, "cursor-one"));
        expect(screen.getByRole("button", { name: "pages.admin.users.load_more" })).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "pages.admin.users.load_more" }));
        expect(await screen.findByText("eva@example.com")).toBeInTheDocument();
        expect(subscriptionUseCase.Execute).toHaveBeenCalledTimes(0);

        // Clicking "Gestionar suscripción" loads details on demand once for u-1
        await user.click(screen.getAllByRole("button", { name: "pages.admin.users.edit_subscription" })[0]);
        await waitFor(() => expect(subscriptionUseCase.Execute).toHaveBeenCalledTimes(1));
        expect(subscriptionUseCase.Execute).toHaveBeenCalledWith("u-1");

        expect(await screen.findByText("pages.admin.users.edit_modal.summary_title")).toBeInTheDocument();

        await user.selectOptions(
            screen.getByLabelText("pages.admin.users.edit_modal.order_status"),
            "Refunded",
        );
        await user.click(screen.getByRole("button", { name: "pages.admin.users.edit_modal.save" }));

        await waitFor(() => expect(updateUseCase.Execute).toHaveBeenCalledWith({
            UserID: "u-1",
            OrderStatus: "Refunded",
        }));
        await waitFor(() => expect(notify).toHaveBeenCalledWith(
            "pages.admin.users.messages.success_title",
            "pages.admin.users.messages.success",
            NotificationVariant.Success,
        ));
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    it("renders subscription load error inside the modal when fetching details on demand fails", async () => {
        const user = userEvent.setup();
        const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
        const listUseCase: IGetAdminUsersPageUseCase = {
            Execute: jest.fn().mockResolvedValue(ok({
                Items: [{
                    Id: "u-err",
                    Email: "error@example.com",
                    FirstName: "Error",
                    LastName: "User",
                    SubscriptionStatus: "active",
                }],
                ContinuationToken: null,
            })),
        };
        const subscriptionUseCase: IGetAdminUserSubscriptionUseCase = {
            Execute: jest.fn().mockResolvedValue(err("US-013")),
        };
        const updateUseCase: IAdminUpdateUserSubscriptionUseCase = {
            Execute: jest.fn().mockResolvedValue(ok(undefined)),
        };

        render(
            <QueryClientProvider client={queryClient}>
                <ToastContext.Provider value={{ ShowNotification: jest.fn() }}>
                    <AdminUsersContext.Provider value={listUseCase}>
                        <AdminUserSubscriptionContext.Provider value={subscriptionUseCase}>
                            <AdminUpdateUserSubscriptionContext.Provider value={updateUseCase}>
                                <MemoryRouter><AdminUsersPage /></MemoryRouter>
                            </AdminUpdateUserSubscriptionContext.Provider>
                        </AdminUserSubscriptionContext.Provider>
                    </AdminUsersContext.Provider>
                </ToastContext.Provider>
            </QueryClientProvider>,
        );

        expect(await screen.findByText("error@example.com")).toBeInTheDocument();
        expect(subscriptionUseCase.Execute).toHaveBeenCalledTimes(0);

        await user.click(screen.getByRole("button", { name: "pages.admin.users.edit_subscription" }));

        expect(await screen.findByRole("alert")).toHaveTextContent(
            "pages.admin.users.edit_modal.load_error: US-013",
        );
        expect(subscriptionUseCase.Execute).toHaveBeenCalledTimes(1);
        expect(subscriptionUseCase.Execute).toHaveBeenCalledWith("u-err");
    });

    it("restarts from the first page when the backend rejects an expired cursor", async () => {
        const user = userEvent.setup();
        const listUseCase: IGetAdminUsersPageUseCase = {
            Execute: jest.fn()
                .mockResolvedValueOnce(ok({
                    Items: [{
                        Id: "u-first",
                        Email: "first@example.com",
                        FirstName: "First",
                        LastName: "User",
                        SubscriptionStatus: null,
                    }],
                    ContinuationToken: "expired-cursor",
                }))
                .mockResolvedValueOnce(err("US-020"))
                .mockResolvedValueOnce(ok({
                    Items: [{
                        Id: "u-restarted",
                        Email: "restarted@example.com",
                        FirstName: "Restarted",
                        LastName: "User",
                        SubscriptionStatus: null,
                    }],
                    ContinuationToken: null,
                })),
        };
        const subscriptionUseCase: IGetAdminUserSubscriptionUseCase = {
            Execute: jest.fn().mockResolvedValue(ok(null)),
        };
        const updateUseCase: IAdminUpdateUserSubscriptionUseCase = {
            Execute: jest.fn().mockResolvedValue(ok(undefined)),
        };
        const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

        render(
            <QueryClientProvider client={queryClient}>
                <ToastContext.Provider value={{ ShowNotification: jest.fn() }}>
                    <AdminUsersContext.Provider value={listUseCase}>
                        <AdminUserSubscriptionContext.Provider value={subscriptionUseCase}>
                            <AdminUpdateUserSubscriptionContext.Provider value={updateUseCase}>
                                <MemoryRouter><AdminUsersPage /></MemoryRouter>
                            </AdminUpdateUserSubscriptionContext.Provider>
                        </AdminUserSubscriptionContext.Provider>
                    </AdminUsersContext.Provider>
                </ToastContext.Provider>
            </QueryClientProvider>,
        );

        expect(await screen.findByText("first@example.com")).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: "pages.admin.users.load_more" }));
        expect(await screen.findByText("pages.admin.users.invalid_cursor")).toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "pages.admin.users.load_more" })).not.toBeInTheDocument();

        await user.click(screen.getByRole("button", { name: "pages.admin.users.restart_from_first_page" }));
        expect(await screen.findByText("restarted@example.com")).toBeInTheDocument();
        expect(listUseCase.Execute).toHaveBeenNthCalledWith(3, 20, undefined);
        expect(screen.queryByText("pages.admin.users.invalid_cursor")).not.toBeInTheDocument();
    });

    it.each(["US-019", "NETWORK_ERROR"])(
        "does not offer pagination restart for unrelated list errors (%s)",
        async (errorCode) => {
            const user = userEvent.setup();
            const listUseCase: IGetAdminUsersPageUseCase = {
                Execute: jest.fn()
                    .mockResolvedValueOnce(ok({
                        Items: [{
                            Id: "u-first",
                            Email: "first@example.com",
                            FirstName: "First",
                            LastName: "User",
                            SubscriptionStatus: null,
                        }],
                        ContinuationToken: "cursor",
                    }))
                    .mockResolvedValueOnce(err(errorCode)),
            };
            const subscriptionUseCase: IGetAdminUserSubscriptionUseCase = {
                Execute: jest.fn().mockResolvedValue(ok(null)),
            };
            const updateUseCase: IAdminUpdateUserSubscriptionUseCase = {
                Execute: jest.fn().mockResolvedValue(ok(undefined)),
            };
            const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

            render(
                <QueryClientProvider client={queryClient}>
                    <ToastContext.Provider value={{ ShowNotification: jest.fn() }}>
                        <AdminUsersContext.Provider value={listUseCase}>
                            <AdminUserSubscriptionContext.Provider value={subscriptionUseCase}>
                                <AdminUpdateUserSubscriptionContext.Provider value={updateUseCase}>
                                    <MemoryRouter><AdminUsersPage /></MemoryRouter>
                                </AdminUpdateUserSubscriptionContext.Provider>
                            </AdminUserSubscriptionContext.Provider>
                        </AdminUsersContext.Provider>
                    </ToastContext.Provider>
                </QueryClientProvider>,
            );

            expect(await screen.findByText("first@example.com")).toBeInTheDocument();
            await user.click(screen.getByRole("button", { name: "pages.admin.users.load_more" }));
            expect(await screen.findByText(`pages.admin.users.list_error: ${errorCode}`)).toBeInTheDocument();
            expect(screen.queryByRole("button", {
                name: "pages.admin.users.restart_from_first_page",
            })).not.toBeInTheDocument();
        },
    );
});
