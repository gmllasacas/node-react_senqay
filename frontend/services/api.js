import axios from "axios";

/**
 * Create a pre-configured Axios client for backend API requests.
 * @param {string} baseURL
 */
export function createApiClient(baseURL) {
  return axios.create({
    baseURL,
    headers: {
      "Content-Type": "application/json"
    }
  });
}
