import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logo from "../../assets/images/logo.jpeg"
import { FaSearch, FaUserCircle, FaSignOutAlt, FaSignInAlt } from "react-icons/fa"
import { useAuth } from '../../context/AuthContext'

const Header = () => {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)
    const menuRef = useRef(null)

    // Close on outside click
    useEffect(() => {
        const onClick = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false)
            }
        }
        document.addEventListener('mousedown', onClick)
        return () => document.removeEventListener('mousedown', onClick)
    }, [])

    const handleLogout = () => {
        logout()
        setMenuOpen(false)
        navigate('/auth')
    }

    const handleLogin = () => {
        setMenuOpen(false)
        navigate('/auth')
    }

    const displayName = user?.name || 'Guest'
    const displayRole = user?.role || (user ? 'Member' : 'Not signed in')

    return (
        <header className='flex justify-between items-center px-8 bg-[#000032] h-[5rem]'>
            {/* Logo */}
            <div className='flex items-center h-full'>
                <img src={logo} className='h-12 w-auto object-contain' alt="Nimbus Logo" />
            </div>

            {/* Search Bar */}
            <div className='flex items-center gap-3 bg-[#1a1a47] p-2 rounded-[15px] px-5 py-2 w[600px]'>
                <input type="text"
                    placeholder="Search..."
                    className='bg-[#33335b] outline-none text-[#f5f5f5] px-3 py-1 rounded-md flex-1' />
                <FaSearch className='text-white' />
            </div>

            {/* User Icons */}
            <div className='flex items-center gap-4 relative' ref={menuRef}>
                <button
                    type='button'
                    onClick={() => setMenuOpen((o) => !o)}
                    className='bg-[#1f1f1f] rounded-[15px] p-3 cursor-pointer hover:bg-[#2a2a2a] transition-colors'
                    aria-label='User menu'
                    aria-haspopup='menu'
                    aria-expanded={menuOpen}
                >
                    <FaUserCircle className='text-[#f5f5f5] text-4xl' />
                </button>
                <div className='flex flex-col items-start'>
                    <h1 className='text-md text-[#f5f5f5] font-semibold'>{displayName}</h1>
                    <p className='text-xs text-[#ababab] font-semibold'>{displayRole}</p>
                </div>

                {/* Dropdown */}
                {menuOpen && (
                    <div
                        role='menu'
                        className='absolute right-0 top-full mt-3 w-64 bg-[#1f1f3d] border border-[#33335b] rounded-xl shadow-2xl z-50 overflow-hidden'
                    >
                        {user ? (
                            <>
                                <div className='px-4 py-3 border-b border-[#33335b]'>
                                    <p className='text-sm font-semibold text-[#f5f5f5] truncate'>
                                        {user.name}
                                    </p>
                                    <p className='text-xs text-[#ababab] truncate'>{user.email}</p>
                                </div>
                                <button
                                    type='button'
                                    onClick={handleLogout}
                                    className='w-full flex items-center gap-3 px-4 py-3 text-sm text-[#f5f5f5] hover:bg-[#2a2a4d] transition-colors text-left cursor-pointer'
                                >
                                    <FaSignOutAlt className='text-[#f6b100]' />
                                    Sign out
                                </button>
                            </>
                        ) : (
                            <>
                                <div className='px-4 py-3 border-b border-[#33335b]'>
                                    <p className='text-sm font-semibold text-[#f5f5f5]'>
                                        You are not signed in
                                    </p>
                                    <p className='text-xs text-[#ababab]'>
                                        Sign in to manage Nimbus POS.
                                    </p>
                                </div>
                                <button
                                    type='button'
                                    onClick={handleLogin}
                                    className='w-full flex items-center gap-3 px-4 py-3 text-sm text-[#f5f5f5] hover:bg-[#2a2a4d] transition-colors text-left cursor-pointer'
                                >
                                    <FaSignInAlt className='text-[#f6b100]' />
                                    Sign in / Register
                                </button>
                            </>
                        )}
                    </div>
                )}
            </div>

        </header>
    )
}

export default Header