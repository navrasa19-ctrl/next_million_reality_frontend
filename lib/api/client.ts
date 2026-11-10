/**
 * NextMillion API Client
 * Centralized HTTP client for communicating with the deployed backend:
 * https://next-million-reality.onrender.com/api
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'https://next-million-reality.onrender.com/api';

export const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL ||
  'https://next-million-reality.onrender.com';

export interface ApiResponse<T> {
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Array<{ in: string; field: string; message: string }>;
  };
  status: number;
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {},
  timeoutMs = 12000
): Promise<ApiResponse<T>> {
  const url = endpoint.startsWith('http')
    ? endpoint
    : `${API_BASE_URL.replace(/\/+$/, '')}/${endpoint.replace(/^\/+/, '')}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...(options.headers || {}),
      },
    });

    clearTimeout(timeoutId);

    const isJson = res.headers.get('content-type')?.includes('application/json');
    const data = isJson ? await res.json() : null;

    if (!res.ok) {
      return {
        status: res.status,
        error: data?.error || {
          code: `HTTP_${res.status}`,
          message: data?.message || res.statusText || 'Request failed',
        },
      };
    }

    return {
      status: res.status,
      data,
    };
  } catch (err: unknown) {
    clearTimeout(timeoutId);
    const isAbort = err instanceof DOMException && err.name === 'AbortError';
    return {
      status: isAbort ? 408 : 500,
      error: {
        code: isAbort ? 'TIMEOUT' : 'NETWORK_ERROR',
        message: isAbort
          ? 'Backend request timed out (Render instance may be waking up).'
          : err instanceof Error
          ? err.message
          : 'Network connection error',
      },
    };
  }
}

