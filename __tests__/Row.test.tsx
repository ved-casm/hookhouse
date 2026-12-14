import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Row from "@/components/Row";

describe("Row", () => {
  let scrollBy: jest.Mock;
  beforeEach(() => {
    scrollBy = jest.fn();
    Object.defineProperty(HTMLElement.prototype, "scrollBy", { configurable: true, value: scrollBy });
  });

  it("renders its cards inside a labelled scroller", () => {
    render(<Row label="Food & Drinks"><p>card</p></Row>);
    expect(screen.getByLabelText("Food & Drinks videos")).toContainElement(screen.getByText("card"));
  });

  it("Previous and Next buttons scroll the row", async () => {
    const user = userEvent.setup();
    render(<Row label="Beauty"><p>card</p></Row>);
    await user.click(screen.getByRole("button", { name: "Next" }));
    await user.click(screen.getByRole("button", { name: "Previous" }));
    expect(scrollBy).toHaveBeenCalledTimes(2);
    expect(scrollBy.mock.calls[0][0].behavior).toBe("smooth");
  });

  it("arrow keys scroll the row", () => {
    render(<Row label="Beauty"><p>card</p></Row>);
    const sc = screen.getByLabelText("Beauty videos");
    fireEvent.keyDown(sc, { key: "ArrowRight" });
    fireEvent.keyDown(sc, { key: "ArrowLeft" });
    fireEvent.keyDown(sc, { key: "a" });
    expect(scrollBy.mock.calls.map((c) => c[0].left)).toEqual([260, -260]);
  });
});
