// Lightweight fetch wrapper for the Nimbus backend.
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const TOKEN_KEY = 'nimbus_token'
const USER_KEY = 'nimbus_user'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (t) => localStorage.setItem(TOKEN_KEY, t)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

export const getStoredUser = () => {
    try {
        const raw = localStorage.getItem(USER_KEY)
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}
export const setStoredUser = (u) => localStorage.setItem(USER_KEY, JSON.stringify(u))
export const clearStoredUser = () => localStorage.removeItem(USER_KEY)

async function request(path, { method = 'GET', body, auth = false } = {}) {
    const headers = { 'Content-Type': 'application/json' }
    if (auth) {
        const token = getToken()
        if (token) headers.Authorization = `Bearer ${token}`
    }
    const res = await fetch(`${BASE_URL}${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
    })
    let data = null
    try {
        data = await res.json()
    } catch {
        data = null
    }
    if (!res.ok) {
        const err = new Error((data && data.message) || `Request failed (${res.status})`)
        err.status = res.status
        err.data = data
        throw err
    }
    return data
}

export const api = {
    get: (path, opts) => request(path, { ...opts, method: 'GET' }),
    post: (path, body, opts) => request(path, { ...opts, method: 'POST', body }),
    put: (path, body, opts) => request(path, { ...opts, method: 'PUT', body }),
    del: (path, opts) => request(path, { ...opts, method: 'DELETE' }),
}

export default api
