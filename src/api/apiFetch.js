// Shared API fetch helper for Shop POS.
// Usage:
//   // GET /GetRecord with query params
//   const { data, ok, error } = await apiGetRecord(
//     { spName: 'uspGetCategories', TypeID: '1' },
//     loginData,
//     { signal: controller.signal },
//   )
//   // POST /InsertUpdateRecord with JSON body
//   const { data, ok, error } = await apiInsertUpdate({ TypeID: 1, spName: '...', JsonString: '...' }, loginData)
//   // Unauthenticated request (e.g. login)
//   const { data, ok, error } = await apiFetch('/GetUserData', { method: 'POST', body: { Username, Password, TypeID: 1 }, skipAuth: true })

import {
  API_BASE_URL,
  getApiSession,
  getAuthorizationHeader,
  normalizeApiSession,
} from './apiConfig.js'

export function getApiMessage(data) {
  return typeof data === 'string'
    ? data
    : data?.message || data?.Message || data?.error || data?.Error || ''
}

export function isAbortError(error) {
  return error?.name === 'AbortError'
}

function buildUrl(endpoint, params) {
  const url = new URL(`${API_BASE_URL}${endpoint}`)
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value))
      }
    }
  }
  return url
}

async function parseResponseBody(response) {
  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    return response.json().catch(() => null)
  }

  const text = await response.text().catch(() => '')
  if (!text) return null

  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

export function getSession(loginData) {
  const stored = getApiSession()
  if (stored?.userID && stored?.token && stored?.connectionString) {
    return stored
  }
  if (loginData) {
    const normalized = normalizeApiSession(loginData)
    if (normalized.userID || normalized.token || normalized.connectionString) {
      return normalized
    }
  }
  return stored
}

function requireSession(loginData, action = 'loading data') {
  const session = getSession(loginData)
  if (!session?.userID || !session?.token || !session?.connectionString) {
    throw new Error(
      !session?.connectionString
        ? 'ConnectionString was not returned by the login service.'
        : `Please sign in before ${action}.`,
    )
  }
  return session
}

export async function apiFetch(endpoint, options = {}) {
  const {
    method = 'GET',
    params,
    body,
    headers: extraHeaders = {},
    skipAuth = false,
    signal,
    session: explicitSession,
  } = options

  const url = buildUrl(endpoint, params)
  const session = skipAuth ? null : explicitSession || getApiSession()

  const isRawBody =
    body === undefined ||
    body === null ||
    typeof body === 'string' ||
    body instanceof FormData ||
    body instanceof URLSearchParams ||
    body instanceof Blob

  const headers = {
    ...(body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
    ...extraHeaders,
  }

  if (!skipAuth && session) {
    if (session.connectionString) {
      headers.ConnectionString = session.connectionString
    }
    if (session.token) {
      headers.Authorization = getAuthorizationHeader(session.token)
    }
  }

  const fetchOptions = {
    method,
    headers,
    ...(signal ? { signal } : {}),
    ...(body !== undefined && body !== null
      ? { body: isRawBody ? body : JSON.stringify(body) }
      : {}),
  }

  const response = await fetch(url, fetchOptions)
  const data = await parseResponseBody(response)

  const error = !response.ok
    ? getApiMessage(data) || `Request failed with status ${response.status}`
    : null

  return {
    url: url.toString(),
    status: response.status,
    ok: response.ok,
    data,
    error,
  }
}

export async function apiGetRecord(params, loginData, options = {}) {
  const session = requireSession(loginData, 'loading data')
  const mergedParams = {
    UserID: String(session.userID),
    ...params,
  }
  return apiFetch('/GetRecord', {
    ...options,
    params: mergedParams,
    session,
  })
}

export async function apiInsertUpdate(body, loginData, options = {}) {
  const session = requireSession(loginData, 'saving data')
  const mergedBody =
    body && typeof body === 'object' && !(body instanceof FormData)
      ? { UserID: Number(session.userID), ...body }
      : body
  return apiFetch('/InsertUpdateRecord', {
    ...options,
    method: 'POST',
    body: mergedBody,
    session,
  })
}
