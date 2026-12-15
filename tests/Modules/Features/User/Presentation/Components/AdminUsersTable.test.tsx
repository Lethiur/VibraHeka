import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AdminUsersTable from "@users/Presentation/Components/AdminUsersTable/AdminUsersTable";
import { ADMIN_SUBSCRIPTION_STATUSES } from "@users/Domain/Entities/AdminUserSubscription";
import { AdminUserRowViewModel } from "@users/Presentation/ViewModels/AdminUserRowViewModel";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, values?: Record<string, string>) => {
      if (values?.name) return `${key} ${values.name}`;
      if (values?.error) return `${key}: ${values.error}`;
      return key;
    },
  }),
}));

describe("AdminUsersTable", () => {
  const subscribedUser: AdminUserRowViewModel = {
    id: "user-1",
    name: "Ana",
    lastName: "Pérez",
    email: "ana@example.com",
    subscriptionStatus: ADMIN_SUBSCRIPTION_STATUSES.Active,
  };
  const unsubscribedUser: AdminUserRowViewModel = {
    id: "user-2",
    name: "Luis",
    lastName: "García",
    email: "luis@example.com",
    subscriptionStatus: null,
  };

  const renderTable = (props: Partial<React.ComponentProps<typeof AdminUsersTable>> = {}) =>
    render(
      <MemoryRouter>
        <AdminUsersTable
          users={[subscribedUser, unsubscribedUser]}
          loading={false}
          loadingMore={false}
          error={null}
          invalidCursor={false}
          hasMore={false}
          onLoadMore={jest.fn()}
          onRestartFromFirstPage={jest.fn()}
          onEditSubscription={jest.fn()}
          {...props}
        />
      </MemoryRouter>,
    );

  it("renders the 6 columns, subscription status badge or no subscription, and action button only for subscribed users", () => {
    renderTable();

    const headers = screen.getAllByRole("columnheader");
    expect(headers).toHaveLength(6);
    expect(headers.map((header) => header.textContent)).toEqual([
      "pages.admin.users.columns.id",
      "pages.admin.users.columns.name",
      "pages.admin.users.columns.last_name",
      "pages.admin.users.columns.email",
      "pages.admin.users.columns.subscription_status",
      "pages.admin.users.columns.actions",
    ]);

    expect(screen.getByText("ana@example.com")).toBeInTheDocument();
    expect(screen.getByText("luis@example.com")).toBeInTheDocument();
    expect(screen.getByText("pages.admin.users.no_subscription")).toBeInTheDocument();
    expect(screen.getByText("pages.admin.users.subscription_status.active")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "pages.admin.users.edit_subscription" })).toHaveLength(1);
  });

  it("renders loading, error, and empty states with colSpan 6", () => {
    const { rerender } = renderTable({ loading: true });
    expect(screen.getByText("pages.admin.users.loading")).toBeInTheDocument();

    rerender(
      <MemoryRouter>
        <AdminUsersTable
          users={[]}
          loading={false}
          loadingMore={false}
          error="No se pudieron cargar los usuarios"
          invalidCursor={false}
          hasMore={false}
          onLoadMore={jest.fn()}
          onRestartFromFirstPage={jest.fn()}
          onEditSubscription={jest.fn()}
        />
      </MemoryRouter>,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("No se pudieron cargar los usuarios");

    rerender(
      <MemoryRouter>
        <AdminUsersTable
          users={[]}
          loading={false}
          loadingMore={false}
          error={null}
          invalidCursor={false}
          hasMore={false}
          onLoadMore={jest.fn()}
          onRestartFromFirstPage={jest.fn()}
          onEditSubscription={jest.fn()}
        />
      </MemoryRouter>,
    );
    const emptyCell = screen.getByText("pages.admin.users.empty").closest("td");
    expect(emptyCell).toHaveAttribute("colspan", "6");
  });

  it("allows loading the next page even when the current page is empty", async () => {
    const user = userEvent.setup();
    const onLoadMore = jest.fn();
    renderTable({ users: [], hasMore: true, onLoadMore });

    await user.click(screen.getByRole("button", { name: "pages.admin.users.load_more" }));

    expect(screen.getByText("pages.admin.users.empty")).toBeInTheDocument();
    expect(onLoadMore).toHaveBeenCalledTimes(1);
  });

  it("keeps loaded users visible when loading a later page fails", () => {
    renderTable({ error: "No se pudo cargar la siguiente página" });

    expect(screen.getByRole("alert")).toHaveTextContent("No se pudo cargar la siguiente página");
    expect(screen.getByText("ana@example.com")).toBeInTheDocument();
    expect(screen.getByText("luis@example.com")).toBeInTheDocument();
  });

  it("invokes the edit action for a subscribed user only", async () => {
    const user = userEvent.setup();
    const onEditSubscription = jest.fn();
    renderTable({ onEditSubscription });

    await user.click(screen.getByRole("button", { name: "pages.admin.users.edit_subscription" }));

    expect(onEditSubscription).toHaveBeenCalledWith(subscribedUser);
    expect(onEditSubscription).toHaveBeenCalledTimes(1);
  });

  it("treats toBeCancelled and trailing subscriptions as active badges", () => {
    const toBeCancelledUser: AdminUserRowViewModel = {
      ...subscribedUser,
      id: "user-3",
      name: "Marta",
      email: "marta@example.com",
      subscriptionStatus: ADMIN_SUBSCRIPTION_STATUSES.ToBeCancelled,
    };
    const trailingUser: AdminUserRowViewModel = {
      ...subscribedUser,
      id: "user-4",
      name: "Leo",
      email: "leo@example.com",
      subscriptionStatus: ADMIN_SUBSCRIPTION_STATUSES.Trailing,
    };

    renderTable({ users: [toBeCancelledUser, trailingUser] });

    expect(screen.getByText("pages.admin.users.subscription_status.toBeCancelled")).toHaveClass("status-badge--active");
    expect(screen.getByText("pages.admin.users.subscription_status.trailing")).toHaveClass("status-badge--active");
  });

  it("renders search input, notifies changes, clears search, and displays empty_search state", async () => {
    const user = userEvent.setup();
    const onSearchChange = jest.fn();
    const onClearSearch = jest.fn();

    const { rerender } = renderTable({
      searchValue: "",
      onSearchChange,
      onClearSearch,
    });

    const searchInput = screen.getByRole("searchbox", { name: "pages.admin.users.search_label" });
    expect(searchInput).toHaveAttribute("placeholder", "pages.admin.users.search_placeholder");
    expect(screen.queryByRole("button", { name: "pages.admin.users.clear_search" })).not.toBeInTheDocument();

    await user.type(searchInput, "ana");
    expect(onSearchChange).toHaveBeenCalledTimes(3);
    expect(onSearchChange).toHaveBeenNthCalledWith(1, "a");
    expect(onSearchChange).toHaveBeenNthCalledWith(2, "n");
    expect(onSearchChange).toHaveBeenNthCalledWith(3, "a");

    rerender(
      <MemoryRouter>
        <AdminUsersTable
          users={[]}
          loading={false}
          loadingMore={false}
          error={null}
          invalidCursor={false}
          hasMore={false}
          searchValue="zzz"
          hasActiveSearch={true}
          onSearchChange={onSearchChange}
          onClearSearch={onClearSearch}
          onLoadMore={jest.fn()}
          onRestartFromFirstPage={jest.fn()}
          onEditSubscription={jest.fn()}
        />
      </MemoryRouter>,
    );

    expect(screen.getByText("pages.admin.users.empty_search")).toBeInTheDocument();
    expect(screen.queryByText("pages.admin.users.empty")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "pages.admin.users.clear_search" }));
    expect(onClearSearch).toHaveBeenCalledTimes(1);
  });
});
