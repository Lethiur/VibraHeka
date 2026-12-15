import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AdminUsersTable from "@users/Presentation/Components/AdminUsersTable/AdminUsersTable";
import {
  ADMIN_ORDER_STATUSES,
  ADMIN_SUBSCRIPTION_STATUSES,
} from "@users/Domain/Entities/AdminUserSubscription";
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
    subscription: {
      startDate: "2026-01-01T00:00:00.000Z",
      endDate: "2026-12-31T00:00:00.000Z",
      subscriptionStatus: ADMIN_SUBSCRIPTION_STATUSES.Active,
      orderStatus: ADMIN_ORDER_STATUSES.Paid,
    },
    subscriptionLoading: false,
    subscriptionError: null,
  };
  const unsubscribedUser: AdminUserRowViewModel = {
    id: "user-2",
    name: "Luis",
    lastName: "García",
    email: "luis@example.com",
    subscription: null,
    subscriptionLoading: false,
    subscriptionError: null,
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

  it("shows all users, subscription details when present, and no subscription otherwise", () => {
    renderTable();

    expect(screen.getByText("ana@example.com")).toBeInTheDocument();
    expect(screen.getByText("luis@example.com")).toBeInTheDocument();
    expect(screen.getByText("pages.admin.users.no_subscription")).toBeInTheDocument();
    expect(screen.getByText("pages.admin.users.subscription_status.active")).toBeInTheDocument();
    expect(screen.getByText("pages.admin.users.order_status.Paid")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "pages.admin.users.edit_subscription" })).toHaveLength(1);
  });

  it("renders loading, error, and empty states", () => {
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
    expect(screen.getByText("pages.admin.users.empty")).toBeInTheDocument();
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

  it("treats toBeCancelled subscriptions as active and translates subscription errors", () => {
    const toBeCancelledUser: AdminUserRowViewModel = {
      ...subscribedUser,
      id: "user-3",
      name: "Marta",
      email: "marta@example.com",
      subscription: {
        ...subscribedUser.subscription!,
        subscriptionStatus: ADMIN_SUBSCRIPTION_STATUSES.ToBeCancelled,
      },
    };
    const errorUser: AdminUserRowViewModel = {
      ...unsubscribedUser,
      id: "user-4",
      email: "err@example.com",
      subscriptionError: "US-013",
    };

    renderTable({ users: [toBeCancelledUser, errorUser] });

    const badge = screen.getByText("pages.admin.users.subscription_status.toBeCancelled");
    expect(badge).toHaveClass("status-badge--active");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "pages.admin.users.subscription_load_error: errors.subscription.US-013",
    );
  });
});
