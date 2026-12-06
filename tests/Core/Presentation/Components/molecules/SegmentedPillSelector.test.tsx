import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SegmentedPillSelector from "@core/Presentation/Components/molecules/SegmentedPillSelector/SegmentedPillSelector";

describe("SegmentedPillSelector", () => {
  const options = [
    { value: "EUR", label: "EUR" },
    { value: "USD", label: "USD" },
    { value: "ARS", label: "ARS" },
  ] as const;

  it("supports uncontrolled mode with hidden input and FormData", async () => {
    const user = userEvent.setup();
    const submittedValues: string[] = [];

    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          submittedValues.push(String(data.get("currency")));
        }}
      >
        <SegmentedPillSelector
          name="currency"
          label="Moneda"
          options={options}
          defaultValue="EUR"
        />
        <button type="submit">Enviar</button>
      </form>,
    );

    const eurPill = screen.getByRole("button", { name: "EUR" });
    const usdPill = screen.getByRole("button", { name: "USD" });

    expect(eurPill).toHaveAttribute("aria-pressed", "true");
    expect(usdPill).toHaveAttribute("aria-pressed", "false");

    await user.click(usdPill);
    expect(usdPill).toHaveAttribute("aria-pressed", "true");

    await user.click(screen.getByRole("button", { name: "Enviar" }));
    expect(submittedValues).toEqual(["USD"]);
  });

  it("supports controlled mode with value and onChange", async () => {
    const user = userEvent.setup();
    const onChange = jest.fn();

    render(
      <SegmentedPillSelector
        label="Moneda"
        options={options}
        value="EUR"
        onChange={onChange}
      />,
    );

    await user.click(screen.getByRole("button", { name: "ARS" }));
    expect(onChange).toHaveBeenCalledWith("ARS");
  });
});
