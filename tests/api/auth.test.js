vi.mock("@/lib/db", () => ({
  connectDB: vi.fn(),
}));

vi.mock("@/models/User", () => ({
  default: {
    findOne: vi.fn(),
    create: vi.fn(),
  },
}));

vi.mock("@/models/Portfolio", () => ({
  default: {
    create: vi.fn(),
  },
}));

vi.mock("@/lib/auth", () => ({
  hashPassword: vi.fn(),
  comparePassword: vi.fn(),
  signAuthToken: vi.fn(),
  attachAuthCookie: vi.fn(),
}));

import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Portfolio from "@/models/Portfolio";
import { attachAuthCookie, comparePassword, hashPassword, signAuthToken } from "@/lib/auth";
import { POST as registerPost } from "@/app/api/auth/register/route";
import { POST as loginPost } from "@/app/api/auth/login/route";

describe("Auth route handlers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("registers a new user and creates a starter portfolio", async () => {
    hashPassword.mockResolvedValue("hashed-password");
    signAuthToken.mockReturnValue("signed-token");
    User.findOne.mockResolvedValue(null);
    User.create.mockResolvedValue({
      _id: "user-1",
      name: "Ada Lovelace",
      email: "ada@example.com",
      username: "ada_lovelace",
    });
    Portfolio.create.mockResolvedValue({ _id: "portfolio-1" });

    const request = new Request("http://localhost/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Ada Lovelace",
        email: "ada@example.com",
        username: "ada_lovelace",
        password: "strongpassword",
      }),
    });

    const response = await registerPost(request);
    const body = await response.json();

    expect(connectDB).toHaveBeenCalledTimes(1);
    expect(hashPassword).toHaveBeenCalledWith("strongpassword");
    expect(Portfolio.create).toHaveBeenCalledTimes(1);
    expect(attachAuthCookie).toHaveBeenCalledWith(response, "signed-token");
    expect(response.status).toBe(201);
    expect(body.user.username).toBe("ada_lovelace");
  });

  it("returns 409 when register receives a duplicate user", async () => {
    User.findOne.mockResolvedValue({ _id: "existing-user" });

    const request = new Request("http://localhost/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Ada",
        email: "ada@example.com",
        username: "ada",
        password: "strongpassword",
      }),
    });

    const response = await registerPost(request);
    const body = await response.json();

    expect(response.status).toBe(409);
    expect(body.message).toMatch(/already in use/i);
  });

  it("logs in an existing user", async () => {
    const user = {
      _id: "user-1",
      name: "Ada Lovelace",
      email: "ada@example.com",
      username: "ada_lovelace",
      password: "hashed-password",
    };

    User.findOne.mockResolvedValue(user);
    comparePassword.mockResolvedValue(true);
    signAuthToken.mockReturnValue("signed-token");

    const request = new Request("http://localhost/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "ada@example.com",
        password: "strongpassword",
      }),
    });

    const response = await loginPost(request);
    const body = await response.json();

    expect(connectDB).toHaveBeenCalledTimes(1);
    expect(comparePassword).toHaveBeenCalledWith("strongpassword", "hashed-password");
    expect(attachAuthCookie).toHaveBeenCalledWith(response, "signed-token");
    expect(response.status).toBe(200);
    expect(body.user.email).toBe("ada@example.com");
  });

  it("returns 401 when login credentials are invalid", async () => {
    User.findOne.mockResolvedValue(null);

    const request = new Request("http://localhost/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "ada@example.com",
        password: "wrong-password",
      }),
    });

    const response = await loginPost(request);
    const body = await response.json();

    expect(response.status).toBe(401);
    expect(body.message).toMatch(/invalid email or password/i);
  });
});
