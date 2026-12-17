/**
 * Endereço e caminho do socket.io da API.
 *
 * - NEXT_PUBLIC_SOCKET_URL, se definido (vazio = mesma origem do site).
 * - Senão, a origem de NEXT_PUBLIC_API_URL (sem o /api: o caminho viraria
 *   parte do namespace do socket.io). Se ela for relativa (/backend/api, no
 *   self-host), a mesma origem.
 * - NEXT_PUBLIC_SOCKET_PATH: no self-host, /backend/socket.io (o Caddy encaminha).
 */
export function socketBaseUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SOCKET_URL;
  if (explicit !== undefined) return explicit;
  const api = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
  return api.startsWith("/") ? "" : new URL(api).origin;
}

export const SOCKET_PATH = process.env.NEXT_PUBLIC_SOCKET_PATH ?? "/socket.io";
