export interface ApiConfig {
  baseUrl: string
  useMockData: boolean
  timeoutMs: number
}

export interface ApiResult<T> {
  data: T
  source: 'mock' | 'api'
  timestamp: string
}

const rawBaseUrl = typeof import.meta.env.VITE_API_BASE_URL === 'string' ? import.meta.env.VITE_API_BASE_URL.trim() : ''

export const apiConfig: ApiConfig = {
  baseUrl: rawBaseUrl,
  useMockData: rawBaseUrl.length === 0,
  timeoutMs: 10000,
}

export function wrapMockResult<T>(data: T): ApiResult<T> {
  return {
    data,
    source: 'mock',
    timestamp: new Date().toISOString(),
  }
}
