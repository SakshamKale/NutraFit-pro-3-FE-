const isBrowser = typeof window !== 'undefined';
const isLocalHost =
  isBrowser && /localhost|127\.0\.0\.1/.test(window.location.hostname);

export const API_BASE =
  process.env.REACT_APP_API_URL ||
  (isLocalHost
    ? 'http://localhost:5000'
    : 'https://nutrafit-pro-3-backend.onrender.com');

export const AUTH_TIMEOUT_MS = 5000;
export const CHAT_TIMEOUT_MS = 20000;
