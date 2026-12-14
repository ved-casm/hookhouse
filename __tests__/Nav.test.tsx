import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Nav from "@/components/Nav";
import { CATEGORIES } from "@/lib/data";

describe("Nav", () => {
  it("shows the logo and a link for every section", () => {
    render(<Nav />);
    expect(screen.getByText("HOOK")).toBeInTheDocument();
    for (const c of CATEGORIES) expect(screen.getByRole("link", { name: c.name })).toHaveAttribute("href", `#${c.id}`);
    expect(screen.getByRole("link", { name: "Ad creatives" })).toHaveAttribute("href", "#creatives");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact");
  });

  it("burger opens and closes the menu", async () => {
    const user = userEvent.setup();
    const { container } = render(<Nav />);
    const burger = screen.getByRole("button", { name: "Open menu" });
    expect(burger).toHaveAttribute("aria-expanded", "false");
    await user.click(burger);
    expect(container.querySelector("nav")).toHaveClass("open");
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(container.querySelector("nav")).not.toHaveClass("open");
  });

  it("closes after tapping a link or pressing Escape", async () => {
    const user = userEvent.setup();
    const { container } = render(<Nav />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    await user.click(screen.getByRole("link", { name: "Contact" }));
    expect(container.querySelector("nav")).not.toHaveClass("open");
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    await user.keyboard("{Escape}");
    expect(container.querySelector("nav")).not.toHaveClass("open");
  });
});
