import React, { useState } from 'react'
import { FaUser, FaEnvelope, FaLock, FaPhone, FaEye, FaEyeSlash } from 'react-icons/fa'
import {
    validateEmail,
    validatePassword,
    validateName,
    validatePhone,
    validateConfirmPassword,
} from '../../utils/validators'
import { useAuth } from '../../context/AuthContext'

const Register = ({ onSuccess, switchToLogin }) => {
    const { register } = useAuth()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
    })
    const [errors, setErrors] = useState({})
    const [showPassword, setShowPassword] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [serverError, setServerError] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
        if (serverError) setServerError('')
    }

    const validate = () => {
        const newErrors = {
            name: validateName(formData.name),
            email: validateEmail(formData.email),
            phone: validatePhone(formData.phone),
            password: validatePassword(formData.password),
            confirmPassword: validateConfirmPassword(
                formData.password,
                formData.confirmPassword
            ),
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
            const user = await register({
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
                password: formData.password,
            })
            onSuccess?.(user)
        } catch (err) {
            setServerError(err?.message || 'Unable to create account. Please try again.')
        } finally {
            setSubmitting(false)
        }
    }

    const inputBase =
        'w-full bg-[#1a1a47] text-[#f5f5f5] placeholder:text-[#7a7aa3] pl-10 pr-3 py-2.5 rounded-lg outline-none border focus:border-[#f6b100] transition'

    const errClass = (name) =>
        errors[name] ? 'border-red-500' : 'border-transparent'

    return (
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-3'>
            {/* Name */}
            <div>
                <div className='relative'>
                    <FaUser className='absolute left-3 top-1/2 -translate-y-1/2 text-[#7a7aa3]' />
                    <input
                        type='text'
                        name='name'
                        value={formData.name}
                        onChange={handleChange}
                        placeholder='Full name'
                        autoComplete='name'
                        className={`${inputBase} ${errClass('name')}`}
                    />
                </div>
                {errors.name && <p className='text-xs text-red-400 mt-1'>{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
                <div className='relative'>
                    <FaEnvelope className='absolute left-3 top-1/2 -translate-y-1/2 text-[#7a7aa3]' />
                    <input
                        type='email'
                        name='email'
                        value={formData.email}
                        onChange={handleChange}
                        placeholder='you@example.com'
                        autoComplete='email'
                        className={`${inputBase} ${errClass('email')}`}
                    />
                </div>
                {errors.email && <p className='text-xs text-red-400 mt-1'>{errors.email}</p>}
            </div>

            {/* Phone */}
            <div>
                <div className='relative'>
                    <FaPhone className='absolute left-3 top-1/2 -translate-y-1/2 text-[#7a7aa3]' />
                    <input
                        type='tel'
                        name='phone'
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder='+250 7XX XXX XXX'
                        autoComplete='tel'
                        className={`${inputBase} ${errClass('phone')}`}
                    />
                </div>
                {errors.phone && <p className='text-xs text-red-400 mt-1'>{errors.phone}</p>}
            </div>

            {/* Password */}
            <div>
                <div className='relative'>
                    <FaLock className='absolute left-3 top-1/2 -translate-y-1/2 text-[#7a7aa3]' />
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name='password'
                        value={formData.password}
                        onChange={handleChange}
                        placeholder='Password (min 6 chars)'
                        autoComplete='new-password'
                        className={`${inputBase} pr-10 ${errClass('password')}`}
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

            {/* Confirm Password */}
            <div>
                <div className='relative'>
                    <FaLock className='absolute left-3 top-1/2 -translate-y-1/2 text-[#7a7aa3]' />
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name='confirmPassword'
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder='Confirm password'
                        autoComplete='new-password'
                        className={`${inputBase} ${errClass('confirmPassword')}`}
                    />
                </div>
                {errors.confirmPassword && (
                    <p className='text-xs text-red-400 mt-1'>{errors.confirmPassword}</p>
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
                {submitting ? 'Creating account...' : 'Create Account'}
            </button>

            <p className='text-xs text-center text-[#ababab]'>
                Already have an account?{' '}
                <button
                    type='button'
                    onClick={switchToLogin}
                    className='text-[#f6b100] hover:underline'
                >
                    Sign in
                </button>
            </p>
        </form>
    )
}

export default Register
