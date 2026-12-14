import { render, screen, within } from "@testing-library/react";
import Home from "@/app/page";
import { CATEGORIES, BOARDS } from "@/lib/data";

describe("Home page", () => {
  beforeEach(() => render(<Home />));

  it("shows the hero", () => {
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Scroll.Stop.Sell!");
    expect(screen.getByRole("link", { name: /see the work/i })).toHaveAttribute("href", "#work");
  });

  it("has a section with every video for each category", () => {
    for (const c of CATEGORIES) {
      const sec = document.getElementById(c.id)!;
      expect(within(sec).getByRole("heading", { level: 2 })).toHaveTextContent(c.name);
      const buttons = within(sec).getAllByRole("button", { name: /^Play / });
      expect(buttons).toHaveLength(c.videos.length);
      c.videos.forEach((v, i) => expect(buttons[i]).toHaveAttribute("data-src", `/videos/${v.src}.mp4`));
    }
  });

  it("marks the landscape video as wide", () => {
    const btn = screen.getByRole("button", { name: "Play tennis activewear, cinematic ad" });
    expect(btn).toHaveAttribute("data-w");
  });

  it("groups ad creatives by brand", () => {
    for (const b of BOARDS) {
      const h = screen.getByRole("heading", { level: 3, name: b.brand });
      const board = h.closest("article")!;
      expect(within(board).getAllByRole("button", { name: new RegExp(`Open ${b.brand} creative`) })).toHaveLength(b.imgs.length);
    }
  });

  it("every image has alt text", () => {
    for (const img of document.querySelectorAll("img")) expect(img).toHaveAttribute("alt");
  });

  it("has the contact email and form", () => {
    expect(screen.getByRole("link", { name: "hookhousebypragya@gmail.com" })).toHaveAttribute("href", "mailto:hookhousebypragya@gmail.com");
    expect(screen.getByLabelText("Tell us about the product")).toBeInTheDocument();
  });
});
