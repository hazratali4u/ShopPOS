export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'https://apipos.azkopos.com/AzkoAPI'

const API_SESSION_KEY = 'shoppos.apiSession'

function findField(value, fieldNames) {
  if (!value || typeof value !== 'object') return ''
  const names = new Set(fieldNames.map((name) => name.toLowerCase()))

  for (const [key, fieldValue] of Object.entries(value)) {
    if (names.has(key.toLowerCase()) && fieldValue != null && fieldValue !== '') {
      return fieldValue
    }
  }

  for (const fieldValue of Object.values(value)) {
    const result = findField(fieldValue, fieldNames)
    if (result) return result
  }

  return ''
}

export function normalizeApiSession(data) {
  return {
    userID: findField(data, ['userID', 'userId']),
    token: findField(data, ['token']),
    connectionString: findField(data, [
      'connectionString',
      'connectionstring',
      'connString',
      'dbConnectionString',
    ]),
  }
}

export function saveApiSession(data) {
  const session = normalizeApiSession(data)
  sessionStorage.setItem(API_SESSION_KEY, JSON.stringify(session))
  return session
}

export function getApiSession() {
  try {
    const stored = sessionStorage.getItem(API_SESSION_KEY)
    return stored ? normalizeApiSession(JSON.parse(stored)) : null
  } catch {
    return null
  }
}

export function clearApiSession() {
  sessionStorage.removeItem(API_SESSION_KEY)
}

export function getAuthorizationHeader(token) {
  if (!token) return ''
  return token.startsWith('Bearer ') ? token : `Bearer ${token}`
}
