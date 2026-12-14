import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CopyEmail from "@/components/CopyEmail";

describe("CopyEmail", () => {
  it("copies the address and says Copied!", async () => {
    const user = userEvent.setup();
    const writeText = jest.spyOn(navigator.clipboard, "writeText").mockResolvedValue(undefined);
    render(<CopyEmail email="hookhousebypragya@gmail.com" />);
    await user.click(screen.getByRole("button", { name: "Copy" }));
    expect(writeText).toHaveBeenCalledWith("hookhousebypragya@gmail.com");
    expect(await screen.findByRole("button", { name: "Copied!" })).toBeInTheDocument();
  });

  it("falls back when the clipboard is blocked", async () => {
    const user = userEvent.setup();
    jest.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("blocked"));
    render(<CopyEmail email="a@b.co" />);
    await user.click(screen.getByRole("button", { name: "Copy" }));
    expect(await screen.findByRole("button", { name: "Select & copy above" })).toBeInTheDocument();
  });

  it("goes back to Copy after a moment", async () => {
    jest.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    jest.spyOn(navigator.clipboard, "writeText").mockResolvedValue(undefined);
    render(<CopyEmail email="a@b.co" />);
    await user.click(screen.getByRole("button", { name: "Copy" }));
    await screen.findByRole("button", { name: "Copied!" });
    act(() => { jest.advanceTimersByTime(1700); });
    expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument();
    jest.useRealTimers();
  });
});
