import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import AdminSubscriptionEditor from "@users/Presentation/Components/AdminSubscriptionEditor/AdminSubscriptionEditor";
import {
  ADMIN_ORDER_STATUSES as OrderStatus,
  ADMIN_SUBSCRIPTION_STATUSES as SubscriptionStatus,
} from "@users/Domain/Entities/AdminUserSubscription";
import { AdminUserRowViewModel } from "@users/Presentation/ViewModels/AdminUserRowViewModel";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string, values?: { name?: string }) =>
      values?.name ? `${key} ${values.name}` : key,
  }),
}));

describe("AdminSubscriptionEditor", () => {
  const user: AdminUserRowViewModel = {
    id: "user-1",
    name: "Ana",
    lastName: "Pérez",
    email: "ana@example.com",
    subscription: {
      startDate: "2026-01-01T00:00:00.000Z",
      endDate: "2026-12-31T12:30:00.000Z",
      subscriptionStatus: SubscriptionStatus.Active,
      orderStatus: OrderStatus.Paid,
    },
    subscriptionLoading: false,
    subscriptionError: null,
  };

  const renderEditor = (overrides: Partial<React.ComponentProps<typeof AdminSubscriptionEditor>> = {}) =>
    render(
      <MemoryRouter>
        <AdminSubscriptionEditor
          user={user}
          loading={false}
          onSubmit={jest.fn().mockResolvedValue(undefined)}
          onCancel={jest.fn()}
          {...overrides}
        />
      </MemoryRouter>,
    );

  it("submits only changed status fields", async () => {
    const userEventApi = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    renderEditor({ onSubmit });

    await userEventApi.selectOptions(
      screen.getByLabelText("pages.admin.users.edit_modal.order_status"),
      OrderStatus.Refunded,
    );
    await userEventApi.click(screen.getByRole("button", { name: "pages.admin.users.edit_modal.save" }));

    expect(onSubmit).toHaveBeenCalledWith({
      UserID: "user-1",
      OrderStatus: OrderStatus.Refunded,
    });
  });

  it("omits a blank end date rather than sending a deletion", async () => {
    const userEventApi = userEvent.setup();
    const onSubmit = jest.fn().mockResolvedValue(undefined);
    renderEditor({ onSubmit });

    fireEvent.change(screen.getByLabelText("pages.admin.users.edit_modal.end_date"), {
      target: { value: "" },
    });
    await userEventApi.selectOptions(
      screen.getByLabelText("pages.admin.users.edit_modal.subscription_status"),
      SubscriptionStatus.Inactive,
    );
    await userEventApi.click(screen.getByRole("button", { name: "pages.admin.users.edit_modal.save" }));

    expect(onSubmit).toHaveBeenCalledWith({
      UserID: "user-1",
      SubscriptionStatus: SubscriptionStatus.Inactive,
    });
  });

  it("disables unchanged updates and all controls while saving", () => {
    const { rerender } = renderEditor();
    expect(screen.getByRole("button", { name: "pages.admin.users.edit_modal.save" })).toBeDisabled();

    rerender(
      <MemoryRouter>
        <AdminSubscriptionEditor
          user={user}
          loading
          onSubmit={jest.fn()}
          onCancel={jest.fn()}
        />
      </MemoryRouter>,
    );
    expect(screen.getByLabelText("pages.admin.users.edit_modal.end_date")).toBeDisabled();
    expect(screen.getByLabelText("pages.admin.users.edit_modal.subscription_status")).toBeDisabled();
    expect(screen.getByLabelText("pages.admin.users.edit_modal.order_status")).toBeDisabled();
    expect(screen.getByRole("button", { name: "pages.admin.users.edit_modal.saving" })).toBeDisabled();
  });

  it("treats sentinel 0001-01-01 dates as empty in datetime-local input", () => {
    renderEditor({
      user: {
        ...user,
        subscription: {
          ...user.subscription!,
          endDate: "0001-01-01T00:00:00+00:00",
        },
      },
    });

    expect(screen.getByLabelText("pages.admin.users.edit_modal.end_date")).toHaveValue("");
  });
});
