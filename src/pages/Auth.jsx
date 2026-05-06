import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from '../assets/images/nimbuspos.png'
import Login from '../components/auth/Login'
import Register from '../components/auth/Register'

const Auth = () => {
    const navigate = useNavigate()
    const [isRegister, setIsRegister] = useState(false)

    const handleAuthSuccess = () => {
        // Token + user are already persisted by the auth context.
        navigate('/')
    }

    return (
        <section className='bg-[#1a1a47] min-h-screen flex items-center justify-center px-4 py-8'>
            <div className='w-full max-w-md bg-[#262650] rounded-2xl shadow-2xl p-8'>
                {/* Logo / Brand */}
                <div className='flex flex-col items-center mb-6'>
                    <img
                        src={logo}
                        alt='Nimbus POS'
                        className='h-14 w-auto object-contain mb-3'
                    />
                    <h1 className='text-2xl font-bold text-[#f5f5f5]'>
                        {isRegister ? 'Create an account' : 'Welcome back'}
                    </h1>
                    <p className='text-sm text-[#ababab] mt-1'>
                        {isRegister
                            ? 'Sign up to start managing Nimbus POS'
                            : 'Sign in to continue to Nimbus POS'}
                    </p>
                </div>

                {/* Tabs */}
                <div className='flex bg-[#1a1a47] rounded-lg p-1 mb-6'>
                    <button
                        type='button'
                        onClick={() => setIsRegister(false)}
                        className={`flex-1 py-2 rounded-md text-sm font-semibold transition ${!isRegister
                            ? 'bg-[#f6b100] text-[#1a1a47]'
                            : 'text-[#ababab] hover:text-white'
                            }`}
                    >
                        Login
                    </button>
                    <button
                        type='button'
                        onClick={() => setIsRegister(true)}
                        className={`flex-1 py-2 rounded-md text-sm font-semibold transition ${isRegister
                            ? 'bg-[#f6b100] text-[#1a1a47]'
                            : 'text-[#ababab] hover:text-white'
                            }`}
                    >
                        Register
                    </button>
                </div>

                {/* Form */}
                {isRegister ? (
                    <Register
                        onSuccess={handleAuthSuccess}
                        switchToLogin={() => setIsRegister(false)}
                    />
                ) : (
                    <Login onSuccess={handleAuthSuccess} />
                )}
            </div>
        </section>
    )
}

export default Auth