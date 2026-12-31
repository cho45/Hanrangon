let isGlobalLoading = $state(false);

type RequestBody = BodyInit | FormData | Record<string, unknown> | object;

interface RequestOptions extends Omit<RequestInit, 'body'> {
  params?: Record<string, string | number>;
  body?: RequestBody;
}

export class ApiClient {
  private sk: string = '';
  private fetchFn: typeof fetch;

  constructor(fetchFn?: typeof fetch) {
    this.fetchFn = fetchFn || (typeof window !== 'undefined' ? fetch.bind(window) : fetch);
    if (typeof document !== 'undefined') {
      const meta = document.querySelector('meta[name="csrf-token"]');
      if (meta) {
        this.sk = (meta as HTMLMetaElement).content;
      }
    }
  }

  get loading() {
    return isGlobalLoading;
  }

  async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    isGlobalLoading = true;
    try {
      const url = new URL(path, window.location.origin);
      if (options.params) {
        Object.entries(options.params).forEach(([key, val]) => {
          url.searchParams.append(key, String(val));
        });
      }

      const headers = new Headers(options.headers || {});
      headers.set('X-Requested-With', 'fetch');

      let body: BodyInit | undefined;
      const rawBody = options.body;
      if (options.method && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(options.method.toUpperCase())) {
        if (rawBody instanceof FormData) {
          rawBody.set('sk', this.sk);
          body = rawBody;
        } else if (rawBody && typeof rawBody === 'object' && !(rawBody instanceof Blob) && !(rawBody instanceof ArrayBuffer) && !(rawBody instanceof URLSearchParams) && !ArrayBuffer.isView(rawBody)) {
          headers.set('Content-Type', 'application/json');
          body = JSON.stringify(rawBody);
        } else {
          body = rawBody as BodyInit | undefined;
        }
      } else {
        body = rawBody as BodyInit | undefined;
      }

      const response = await this.fetchFn(url.toString(), {
        ...options,
        headers,
        body
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } finally {
      isGlobalLoading = false;
    }
  }

  get<T>(path: string, params?: Record<string, string | number>) {
    return this.request<T>(path, { method: 'GET', params });
  }

  post<T>(path: string, body?: RequestBody) {
    return this.request<T>(path, { method: 'POST', body });
  }

  get skValue() {
    return this.sk;
  }
}

export const api = new ApiClient();
