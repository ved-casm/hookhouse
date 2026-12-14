/** @jest-environment node */
const fetchMock = jest.fn();
global.fetch = fetchMock as unknown as typeof fetch;
// read the payload each Brevo call sent
const sent = () => fetchMock.mock.calls.map((c) => ({ url: c[0], headers: c[1].headers, ...JSON.parse(c[1].body) }));

import { POST } from "@/app/api/contact/route";

const req = (body: unknown) => new Request("http://localhost/api/contact", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: typeof body === "string" ? body : JSON.stringify(body),
});
const good = { name: "Riya", email: "riya@example.com", brand: "Glow Co", need: "Both", message: "Line one\nLine two" };

describe("POST /api/contact", () => {
  const env = process.env;
  beforeEach(() => {
    fetchMock.mockReset().mockResolvedValue({ ok: true, text: async () => "" });
    process.env = { ...env, BREVO_API_KEY: "test-key" };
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
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("quietly ignores bots that fill the honeypot", async () => {
    const r = await POST(req({ ...good, website: "spam.com" }));
    expect(r.status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns 500 when the mail key is not set up", async () => {
    delete process.env.BREVO_API_KEY;
    expect((await POST(req(good))).status).toBe(500);
  });

  it("sends the owner mail and the client thank-you", async () => {
    const r = await POST(req(good));
    expect(r.status).toBe(200);
    expect(await r.json()).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const [owner, client] = sent();
    expect(owner.url).toBe("https://api.brevo.com/v3/smtp/email");
    expect(owner.headers["api-key"]).toBe("test-key");
    expect(owner).toMatchObject({ sender: { email: "hookhousebypragya@gmail.com" }, to: [{ email: "hookhousebypragya@gmail.com" }], replyTo: { email: "riya@example.com" }, subject: "New brief from Riya (Glow Co)" });
    expect(owner.htmlContent).toContain("Riya");
    expect(owner.htmlContent).toContain("Line one<br>Line two");
    expect(client).toMatchObject({ to: [{ email: "riya@example.com", name: "Riya" }], subject: "Thanks Riya! Hookhouse got your brief" });
    expect(client.htmlContent).toContain("Brief received!");
  });

  it("escapes HTML so nobody can inject markup into the mails", async () => {
    await POST(req({ ...good, name: "<b>Riya</b>", message: "<script>x</script>" }));
    const html = sent()[0].htmlContent as string;
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;b&gt;Riya&lt;/b&gt;");
  });

  it("keeps subjects on one line", async () => {
    await POST(req({ ...good, brand: "A\r\nBcc: x@y.z" }));
    expect(sent()[0].subject).not.toMatch(/[\r\n]/);
  });

  it("returns 502 when the mail service fails", async () => {
    fetchMock.mockResolvedValueOnce({ ok: false, status: 401, text: async () => "bad key" });
    expect((await POST(req(good))).status).toBe(502);
  });
});
