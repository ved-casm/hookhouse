import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ContactForm from "@/components/ContactForm";

const fill = async (user: ReturnType<typeof userEvent.setup>, o: Partial<Record<string, string>> = {}) => {
  const v = { name: "Riya", email: "riya@example.com", brand: "Glow Co", message: "New serum launch", ...o };
  if (v.name) await user.type(screen.getByLabelText("Your name"), v.name);
  if (v.email) await user.type(screen.getByLabelText("Email"), v.email);
  if (v.brand) await user.type(screen.getByLabelText("Brand / company"), v.brand);
  await user.selectOptions(screen.getByLabelText("What do you need?"), "Both");
  if (v.message) await user.type(screen.getByLabelText("Tell us about the product"), v.message);
};

describe("ContactForm", () => {
  afterEach(() => { (global.fetch as unknown) = undefined; });

  it("has every field a client needs", () => {
    render(<ContactForm />);
    for (const l of ["Your name", "Email", "Brand / company", "What do you need?", "Tell us about the product"]) {
      expect(screen.getByLabelText(l)).toBeInTheDocument();
    }
    expect(screen.getByRole("button", { name: /send it/i })).toBeEnabled();
  });

  it("blocks an invalid email without calling the server", async () => {
    const user = userEvent.setup();
    global.fetch = jest.fn();
    render(<ContactForm />);
    await fill(user, { email: "not-an-email" });
    await user.click(screen.getByRole("button", { name: /send it/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/valid email/i);
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("blocks an empty message", async () => {
    const user = userEvent.setup();
    global.fetch = jest.fn();
    render(<ContactForm />);
    await fill(user, { message: "" });
    await user.click(screen.getByRole("button", { name: /send it/i }));
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("sends the brief to /api/contact and clears the form", async () => {
    const user = userEvent.setup();
    global.fetch = jest.fn().mockResolvedValue({ ok: true });
    render(<ContactForm />);
    await fill(user);
    await user.click(screen.getByRole("button", { name: /send it/i }));
    expect(await screen.findByText(/thank-you mail is on its way/i)).toHaveClass("ok");
    const [url, init] = (global.fetch as jest.Mock).mock.calls[0];
    expect(url).toBe("/api/contact");
    expect(JSON.parse(init.body)).toMatchObject({ name: "Riya", email: "riya@example.com", brand: "Glow Co", need: "Both", message: "New serum launch" });
    expect(screen.getByLabelText("Your name")).toHaveValue("");
  });

  it("shows the email address when sending fails", async () => {
    const user = userEvent.setup();
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 502 });
    render(<ContactForm />);
    await fill(user);
    await user.click(screen.getByRole("button", { name: /send it/i }));
    expect(await screen.findByText(/hookhousebypragya@gmail.com directly/i)).toHaveClass("err");
    expect(screen.getByRole("button", { name: /send it/i })).toBeEnabled();
  });
});
