// Lightweight client-side validators for the auth forms.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const validateEmail = (email) => {
    if (!email || !email.trim()) return 'Email is required'
    if (!EMAIL_REGEX.test(email.trim())) return 'Enter a valid email address'
    return ''
}

export const validatePassword = (password) => {
    if (!password) return 'Password is required'
    if (password.length < 6) return 'Password must be at least 6 characters'
    return ''
}

export const validateName = (name) => {
    if (!name || !name.trim()) return 'Name is required'
    if (name.trim().length < 2) return 'Name must be at least 2 characters'
    return ''
}

export const validatePhone = (phone) => {
    if (!phone || !phone.trim()) return 'Phone number is required'
    const cleaned = phone.replace(/[\s-]/g, '')
    if (!/^\+?\d{7,15}$/.test(cleaned)) return 'Enter a valid phone number'
    return ''
}

export const validateConfirmPassword = (password, confirm) => {
    if (!confirm) return 'Please confirm your password'
    if (password !== confirm) return 'Passwords do not match'
    return ''
}
