import React, { createContext, useContext, useEffect, useState } from 'react'
import { authApi } from '../https'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => authApi.currentUser())
    const [loading, setLoading] = useState(false)

    // Refresh from server on first mount if a token exists.
    useEffect(() => {
        if (!authApi.isAuthenticated()) return
        let active = true
        setLoading(true)
        authApi
            .me()
            .then((u) => active && setUser(u))
            .catch(() => {
                authApi.logout()
                if (active) setUser(null)
            })
            .finally(() => active && setLoading(false))
        return () => {
            active = false
        }
    }, [])

    const login = async (credentials) => {
        const u = await authApi.login(credentials)
        setUser(u)
        return u
    }

    const register = async (payload) => {
        const u = await authApi.register(payload)
        setUser(u)
        return u
    }

    const logout = () => {
        authApi.logout()
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}
