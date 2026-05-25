vi.mock("@/lib/db", () => ({
  connectDB: vi.fn(),
}));

vi.mock("@/models/Portfolio", () => ({
  default: {
    findOne: vi.fn(),
  },
}));

vi.mock("@/models/User", () => ({
  default: {
    findOne: vi.fn(),
    findByIdAndUpdate: vi.fn(),
  },
}));

vi.mock("@/lib/api/auth/routeAuth", () => ({
  getAuthenticatedUserFromRequest: vi.fn(),
}));

import { connectDB } from "@/lib/db";
import Portfolio from "@/models/Portfolio";
import User from "@/models/User";
import { getAuthenticatedUserFromRequest } from "@/lib/api/auth/routeAuth";
import { GET as getPortfolio, PUT as putPortfolio } from "@/app/api/portfolio/me/route";

describe("Portfolio route handlers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns 401 when user is not authenticated", async () => {
    getAuthenticatedUserFromRequest.mockResolvedValue(null);

    const request = new Request("http://localhost/api/portfolio/me", {
      method: "GET",
    });

    const response = await getPortfolio(request);

    expect(response.status).toBe(401);
  });

  it("returns the signed-in user's portfolio", async () => {
    getAuthenticatedUserFromRequest.mockResolvedValue({ _id: "user-1" });
    const lean = vi.fn().mockResolvedValue({ _id: "portfolio-1", username: "ada" });
    Portfolio.findOne.mockReturnValue({ lean });

    const request = new Request("http://localhost/api/portfolio/me", {
      method: "GET",
    });

    const response = await getPortfolio(request);
    const body = await response.json();

    expect(connectDB).toHaveBeenCalledTimes(1);
    expect(Portfolio.findOne).toHaveBeenCalledWith({ user: "user-1" });
    expect(response.status).toBe(200);
    expect(body.portfolio.username).toBe("ada");
  });

  it("updates portfolio data when payload is valid", async () => {
    getAuthenticatedUserFromRequest.mockResolvedValue({ _id: "user-1" });

    const savedDoc = {
      username: "ada",
      name: "Ada Lovelace",
      save: vi.fn().mockResolvedValue(true),
    };

    Portfolio.findOne.mockResolvedValueOnce(savedDoc).mockResolvedValueOnce(null);
    User.findOne.mockResolvedValue(null);
    User.findByIdAndUpdate.mockResolvedValue({ _id: "user-1", username: "ada_new" });

    const request = new Request("http://localhost/api/portfolio/me", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Ada Lovelace",
        username: "ada_new",
        title: "Engineer",
        bio: "Building elegant, practical software for real users.",
        profileImage: "",
        skills: ["JavaScript", "React"],
        experience: [],
        projects: [],
        education: [],
        socialLinks: {
          github: "https://github.com/ada",
          linkedin: "",
          twitter: "",
          website: "",
        },
        theme: {
          backgroundColor: "#0f172a",
          textColor: "#e2e8f0",
          accentColor: "#22d3ee",
          fontFamily: "Space Grotesk",
        },
      }),
    });

    const response = await putPortfolio(request);

    expect(savedDoc.username).toBe("ada_new");
    expect(savedDoc.save).toHaveBeenCalledTimes(1);
    expect(User.findByIdAndUpdate).toHaveBeenCalledWith("user-1", { username: "ada_new" });
    expect(response.status).toBe(200);
  });

  it("returns 409 when username is already taken", async () => {
    getAuthenticatedUserFromRequest.mockResolvedValue({ _id: "user-1" });

    const currentDoc = {
      username: "ada",
      save: vi.fn(),
    };

    Portfolio.findOne.mockResolvedValueOnce(currentDoc);
    User.findOne.mockResolvedValue({ _id: "other-user" });

    const request = new Request("http://localhost/api/portfolio/me", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Ada Lovelace",
        username: "taken",
        title: "Engineer",
        bio: "Building elegant, practical software for real users.",
        profileImage: "",
        skills: [],
        experience: [],
        projects: [],
        education: [],
        socialLinks: {
          github: "",
          linkedin: "",
          twitter: "",
          website: "",
        },
        theme: {
          backgroundColor: "#0f172a",
          textColor: "#e2e8f0",
          accentColor: "#22d3ee",
          fontFamily: "Space Grotesk",
        },
      }),
    });

    const response = await putPortfolio(request);

    expect(response.status).toBe(409);
    expect(currentDoc.save).not.toHaveBeenCalled();
  });
});
