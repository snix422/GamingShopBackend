import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import CategorySelect from "./CategorySelect";
import { leaguesFixture } from "../../test/fixtures";

describe("CategorySelect", () => {
  it("pokazuje ligi i przekazuje wybraną nazwę", async () => {
    const user = userEvent.setup();
    const onChangeCategory = vi.fn();

    render(
      <CategorySelect
        selectedCategory=""
        onChangeCategory={onChangeCategory}
        leagues={leaguesFixture}
      />,
    );

    await user.click(screen.getByRole("combobox"));
    expect(screen.getByRole("option", { name: "La Liga" })).toBeInTheDocument();

    await user.click(screen.getByRole("option", { name: "La Liga" }));

    expect(onChangeCategory).toHaveBeenCalledWith("La Liga");
  });
});
