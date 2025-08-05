import axios from "axios";
import { createApiClient } from "@/services/api";
import { submitContact } from "@/services/contact.service";

jest.mock("axios", () => ({
  create: jest.fn()
}));

describe("contact.service", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("createApiClient configures axios with baseURL and JSON header", () => {
    const mockClient = { post: jest.fn() };
    axios.create.mockReturnValue(mockClient);

    const client = createApiClient("http://localhost:4000");

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: "http://localhost:4000",
      headers: { "Content-Type": "application/json" }
    });
    expect(client).toBe(mockClient);
  });

  test("submitContact posts payload to /api/contact and returns response data", async () => {
    const mockPost = jest.fn().mockResolvedValue({ data: { id: 1, email: "ana@example.com" } });
    axios.create.mockReturnValue({ post: mockPost });

    const payload = {
      first_name: "Ana",
      last_name: "Perez",
      email: "ana@example.com",
      phone: "999888777",
      message: "Hola"
    };

    const result = await submitContact("http://localhost:4000", payload);

    expect(mockPost).toHaveBeenCalledWith("/api/contact", payload);
    expect(result).toEqual({ id: 1, email: "ana@example.com" });
  });
});
