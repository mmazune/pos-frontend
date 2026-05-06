import React, { useState } from 'react'
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'
import { validateEmail, validatePassword } from '../../utils/validators'
import { useAuth } from '../../context/AuthContext'

const Login = ({ onSuccess }) => {
    const { login } = useAuth()
    const [formData, setFormData] = useState({ email: '', password: '' })
    const [errors, setErrors] = useState({})
    const [showPassword, setShowPassword] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [serverError, setServerError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        // Clear field error as user edits
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
        if (serverError) setServerError('')
    }

    const validate = () => {
        const newErrors = {
            email: validateEmail(formData.email),
            password: validatePassword(formData.password),
        }
        setErrors(newErrors)
        return Object.values(newErrors).every((msg) => !msg)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!validate()) return

        setSubmitting(true)
        setServerError('')
        try {
            const user = await login({
                email: formData.email.trim(),
                password: formData.password,
            })
            onSuccess?.(user)
        } catch (err) {
            setServerError(err?.message || 'Unable to sign in. Please try again.')
        } finally {
            setSubmitting(false)
        }
    }

    const inputBase =
        'w-full bg-[#1a1a47] text-[#f5f5f5] placeholder:text-[#7a7aa3] pl-10 pr-3 py-2.5 rounded-lg outline-none border focus:border-[#f6b100] transition'

    return (
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-4'>
            {/* Email */}
            <div>
                <label className='text-sm text-[#ababab] mb-1 block'>Email</label>
                <div className='relative'>
                    <FaEnvelope className='absolute left-3 top-1/2 -translate-y-1/2 text-[#7a7aa3]' />
                    <input
                        type='email'
                        name='email'
                        value={formData.email}
                        onChange={handleChange}
                        placeholder='you@example.com'
                        autoComplete='email'
                        className={`${inputBase} ${errors.email ? 'border-red-500' : 'border-transparent'
                            }`}
                    />
                </div>
                {errors.email && (
                    <p className='text-xs text-red-400 mt-1'>{errors.email}</p>
                )}
            </div>

            {/* Password */}
            <div>
                <label className='text-sm text-[#ababab] mb-1 block'>Password</label>
                <div className='relative'>
                    <FaLock className='absolute left-3 top-1/2 -translate-y-1/2 text-[#7a7aa3]' />
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name='password'
                        value={formData.password}
                        onChange={handleChange}
                        placeholder='Enter your password'
                        autoComplete='current-password'
                        className={`${inputBase} pr-10 ${errors.password ? 'border-red-500' : 'border-transparent'
                            }`}
                    />
                    <button
                        type='button'
                        onClick={() => setShowPassword((s) => !s)}
                        className='absolute right-3 top-1/2 -translate-y-1/2 text-[#7a7aa3] hover:text-white'
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                </div>
                {errors.password && (
                    <p className='text-xs text-red-400 mt-1'>{errors.password}</p>
                )}
            </div>

            {serverError && (
                <p className='text-sm text-red-400 text-center'>{serverError}</p>
            )}

            <button
                type='submit'
                disabled={submitting}
                className='mt-2 bg-[#f6b100] hover:bg-[#e0a200] disabled:opacity-60 disabled:cursor-not-allowed text-[#1a1a47] font-semibold py-2.5 rounded-lg transition'
            >
                {submitting ? 'Signing in...' : 'Sign In'}
            </button>
        </form>
    )
}

export default Login
