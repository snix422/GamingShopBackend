import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import PriceSelect from "./PriceSelect";

describe("PriceSelect", () => {
  it("wywołuje onChangePrice po wyborze Rosnąco", async () => {
    const user = userEvent.setup();
    const onChangePrice = vi.fn();

    render(<PriceSelect selectedPrice="" onChangePrice={onChangePrice} />);

    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByTestId("asc"));

    expect(onChangePrice).toHaveBeenCalledWith("asc");
  });
});
