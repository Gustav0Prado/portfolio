import axios from "axios";

/** Instância genérica para chamadas HTTP no navegador. */
export const api = axios.create({
  timeout: 10_000,
});

/** Instância pronta para a API pública do GitHub. */
export const githubApi = axios.create({
  baseURL: "https://api.github.com",
  timeout: 10_000,
  headers: {
    Accept: "application/vnd.github+json",
  },
});

export default api;
