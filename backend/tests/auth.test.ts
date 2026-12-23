import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { createApp } from "../src/app";

let app: ReturnType<typeof createApp>;
let server: any;
let baseUrl: string;
let cookie: string | undefined;

beforeAll(async () => {
  app = createApp();
  server = app.listen(0);
  const addr = server.address() as any;
  baseUrl = `http://localhost:${addr.port}`;
});

afterAll(async () => {
  server.close();
});

function headersWith(extra: Record<string, string> = {}) {
  const h: Record<string, string> = { "Content-Type": "application/json", ...extra };
  if (cookie) h.Cookie = cookie;
  return h;
}

async function post(path: string, body: any, extra?: Record<string, string>) {
  const res = await fetch(`${baseUrl}${path}`, {
    method: "POST",
    headers: headersWith(extra),
    body: JSON.stringify(body),
  });
  const setCookie = res.headers.get("set-cookie");
  if (setCookie) cookie = setCookie.split(";")[0];
  return res;
}

async function get(path: string) {
  return fetch(`${baseUrl}${path}`, { headers: headersWith() });
}

describe("Auth API", () => {
  const email = `apitest_${Date.now()}@caretrail.in`;

  it("registers a new patient", async () => {
    const res = await post("/api/auth/register", {
      email,
      password: "Test@1234",
      fullName: "API Test User",
      role: "PATIENT",
      language: "TA",
    });
    expect(res.status).toBe(201);
    const json = await res.json();
    expect(json.token).toBeDefined();
    expect(json.user.email).toBe(email);
    expect(json.user.role).toBe("PATIENT");
    expect(json.user.language).toBe("TA");
  });

  it("rejects duplicate registration", async () => {
    const res = await post("/api/auth/register", {
      email,
      password: "Test@1234",
      fullName: "Dup",
      role: "PATIENT",
      language: "EN",
    });
    expect(res.status).toBe(409);
  });

  it("logs in and sets cookie", async () => {
    const res = await post("/api/auth/login", { email, password: "Test@1234" });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.token).toBeDefined();
    expect(cookie).toBeDefined();
  });

  it("rejects wrong password", async () => {
    const res = await post("/api/auth/login", { email, password: "WrongPassword!" });
    expect(res.status).toBe(401);
  });

  it("requires authentication for /me", async () => {
    cookie = undefined;
    const res = await get("/api/user/me");
    expect(res.status).toBe(401);
  });

  it("returns profile when authenticated", async () => {
    // re-login to set cookie
    await post("/api/auth/login", { email, password: "Test@1234" });
    const res = await get("/api/user/me");
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.user.email).toBe(email);
  });

  it("changes language and persists it", async () => {
    const res = await post("/api/auth/language", { language: "HI" });
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.user.language).toBe("HI");
  });
});

describe("Health", () => {
  it("responds ok", async () => {
    const res = await fetch(`${baseUrl}/health`);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.status).toBe("ok");
  });
});
