import api, {
    setToken,
    clearToken,
    setStoredUser,
    clearStoredUser,
    getStoredUser,
    getToken,
} from './client'

export const authApi = {
    register: async ({ name, email, phone, password }) => {
        const data = await api.post('/auth/register', { name, email, phone, password })
        setToken(data.token)
        setStoredUser(data.user)
        return data.user
    },
    login: async ({ email, password }) => {
        const data = await api.post('/auth/login', { email, password })
        setToken(data.token)
        setStoredUser(data.user)
        return data.user
    },
    me: async () => {
        const data = await api.get('/auth/me', { auth: true })
        setStoredUser(data.user)
        return data.user
    },
    logout: () => {
        clearToken()
        clearStoredUser()
    },
    currentUser: getStoredUser,
    isAuthenticated: () => !!getToken(),
}

export const ordersApi = {
    list: () => api.get('/orders'),
    create: (payload) => api.post('/orders', payload, { auth: true }),
    update: (id, payload) => api.put(`/orders/${id}`, payload, { auth: true }),
    remove: (id) => api.del(`/orders/${id}`, { auth: true }),
}

export const tablesApi = {
    list: () => api.get('/tables'),
    create: (payload) => api.post('/tables', payload, { auth: true }),
    update: (id, payload) => api.put(`/tables/${id}`, payload, { auth: true }),
    remove: (id) => api.del(`/tables/${id}`, { auth: true }),
}

export const menuApi = {
    list: () => api.get('/menu'),
    create: (payload) => api.post('/menu', payload, { auth: true }),
    update: (id, payload) => api.put(`/menu/${id}`, payload, { auth: true }),
    remove: (id) => api.del(`/menu/${id}`, { auth: true }),
}
