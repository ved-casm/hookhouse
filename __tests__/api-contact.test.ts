/** @jest-environment node */
const sendMail = jest.fn();
jest.mock("nodemailer", () => ({ __esModule: true, default: { createTransport: jest.fn(() => ({ sendMail })) } }));

import { POST } from "@/app/api/contact/route";

const req = (body: unknown) => new Request("http://localhost/api/contact", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: typeof body === "string" ? body : JSON.stringify(body),
});
const good = { name: "Riya", email: "riya@example.com", brand: "Glow Co", need: "Both", message: "Line one\nLine two" };

describe("POST /api/contact", () => {
  const env = process.env;
  beforeEach(() => {
    sendMail.mockReset().mockResolvedValue({});
    process.env = { ...env, GMAIL_USER: "hookhousebypragya@gmail.com", GMAIL_APP_PASSWORD: "app-pass" };
    jest.spyOn(console, "error").mockImplementation(() => {});
  });
  afterAll(() => { process.env = env; });

  it("rejects bad JSON", async () => {
    expect((await POST(req("{oops"))).status).toBe(400);
  });

  it("rejects missing fields and bad emails", async () => {
    expect((await POST(req({ ...good, name: "" }))).status).toBe(400);
    expect((await POST(req({ ...good, email: "nope" }))).status).toBe(400);
    expect((await POST(req({ ...good, message: "  " }))).status).toBe(400);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("quietly ignores bots that fill the honeypot", async () => {
    const r = await POST(req({ ...good, website: "spam.com" }));
    expect(r.status).toBe(200);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("returns 500 when Gmail is not set up", async () => {
    delete process.env.GMAIL_APP_PASSWORD;
    expect((await POST(req(good))).status).toBe(500);
  });

  it("sends the owner mail and the client thank-you", async () => {
    const r = await POST(req(good));
    expect(r.status).toBe(200);
    expect(await r.json()).toEqual({ ok: true });
    expect(sendMail).toHaveBeenCalledTimes(2);
    const [owner, client] = sendMail.mock.calls.map((c) => c[0]);
    expect(owner).toMatchObject({ to: "hookhousebypragya@gmail.com", replyTo: "riya@example.com", subject: "New brief from Riya (Glow Co)" });
    expect(owner.html).toContain("Riya");
    expect(owner.html).toContain("Line one<br>Line two");
    expect(client).toMatchObject({ to: "riya@example.com", subject: "Thanks Riya! Hookhouse got your brief" });
    expect(client.html).toContain("Brief received!");
  });

  it("escapes HTML so nobody can inject markup into the mails", async () => {
    await POST(req({ ...good, name: "<b>Riya</b>", message: "<script>x</script>" }));
    const html = sendMail.mock.calls[0][0].html as string;
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;b&gt;Riya&lt;/b&gt;");
  });

  it("keeps subjects on one line", async () => {
    await POST(req({ ...good, brand: "A\r\nBcc: x@y.z" }));
    expect(sendMail.mock.calls[0][0].subject).not.toMatch(/[\r\n]/);
  });

  it("returns 502 when Gmail fails", async () => {
    sendMail.mockRejectedValueOnce(new Error("smtp down"));
    expect((await POST(req(good))).status).toBe(502);
  });
});
