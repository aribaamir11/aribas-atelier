const rawEnvUrl = import.meta.env.VITE_API_URL;
const isLocalHost =
  typeof window !== "undefined" &&
  ["localhost", "127.0.0.1"].includes(window.location.hostname);

export const API_BASE_URL =
  !isLocalHost && (!rawEnvUrl || rawEnvUrl.includes("localhost"))
    ? "https://aribas-atelier.vercel.app"
    : rawEnvUrl || "http://localhost:5000";
