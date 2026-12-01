export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

export interface ApiResponseEnvelope<T = unknown> {
  success: boolean;
  code?: number;
  statusCode?: number;
  message?: string;
  data?: T;
  errors?: Array<{ field?: string; message: string; code?: string }>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export async function apiRequest<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponseEnvelope<T>> {
  const token =
    typeof window !== 'undefined' ? localStorage.getItem('minutehire_token') : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await res.json();
    if (!res.ok) {
      return {
        success: false,
        statusCode: res.status,
        message: data.message || `Request failed with status ${res.status}`,
        ...data,
      };
    }

    return {
      statusCode: res.status,
      ...data,
    };
  } catch (err: unknown) {
    return {
      success: false,
      message:
        err instanceof Error ? err.message : 'Network error or backend unreachable',
    };
  }
}
