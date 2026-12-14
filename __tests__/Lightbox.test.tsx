import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Lightbox from "@/components/Lightbox";

beforeAll(() => {
  Object.defineProperty(HTMLMediaElement.prototype, "play", { configurable: true, value: jest.fn().mockResolvedValue(undefined) });
});

const Page = () => (
  <>
    <button data-src="/videos/matcha.mp4" data-t="matcha, whisk & sip">video</button>
    <button data-src="/videos/activewear.mp4" data-t="tennis" data-w="">wide</button>
    <button data-img="/creatives/splash-1.webp" data-t="Splash">image</button>
    <Lightbox />
  </>
);

describe("Lightbox", () => {
  it("is closed at first", () => {
    render(<Page />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens a video in a small modal, not a new window", async () => {
    const user = userEvent.setup();
    const open = jest.spyOn(window, "open").mockImplementation(() => null);
    const { container } = render(<Page />);
    await user.click(screen.getByText("video"));
    const dialog = screen.getByRole("dialog", { name: "matcha, whisk & sip" });
    expect(dialog).toBeInTheDocument();
    expect(container.querySelector(".lb video")).toHaveAttribute("src", "/videos/matcha.mp4");
    expect(container.querySelector(".lb img")).not.toBeInTheDocument();
    expect(dialog).not.toHaveClass("wide");
    expect(open).not.toHaveBeenCalled();
  });

  it("uses the wide modal for 16:9 videos", async () => {
    const user = userEvent.setup();
    render(<Page />);
    await user.click(screen.getByText("wide"));
    expect(screen.getByRole("dialog")).toHaveClass("wide");
  });

  it("opens an image with no video player", async () => {
    const user = userEvent.setup();
    const { container } = render(<Page />);
    await user.click(screen.getByText("image"));
    expect(screen.getByRole("img", { name: "Splash creative" })).toHaveAttribute("src", "/creatives/splash-1.webp");
    expect(container.querySelector(".lb video")).not.toBeInTheDocument();
  });

  it("closes with the X button, Escape, and a backdrop click", async () => {
    const user = userEvent.setup();
    render(<Page />);
    await user.click(screen.getByText("video"));
    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByText("video"));
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByText("image"));
    fireEvent.click(screen.getByRole("dialog"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("moves focus to the close button when open", async () => {
    const user = userEvent.setup();
    render(<Page />);
    await user.click(screen.getByText("video"));
    expect(screen.getByRole("button", { name: "Close" })).toHaveFocus();
  });
});
