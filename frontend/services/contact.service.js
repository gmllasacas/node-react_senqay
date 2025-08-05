import { createApiClient } from "@/services/api";

/**
 * Submit a contact form payload to the backend API.
 * @param {string} backendHost
 * @param {Record<string, unknown>} data
 */
export async function submitContact(backendHost, data) {
  const client = createApiClient(backendHost);
  const response = await client.post("/api/contact", data);
  return response.data;
}
