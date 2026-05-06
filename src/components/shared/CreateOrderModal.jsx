import React, { useState } from 'react'
import { IoClose } from 'react-icons/io5'
import { FaMinus, FaPlus } from 'react-icons/fa'

const CreateOrderModal = ({ isOpen, onClose, onSubmit }) => {
    const [customerName, setCustomerName] = useState('')
    const [customerPhone, setCustomerPhone] = useState('')
    const [guestCount, setGuestCount] = useState(0)

    if (!isOpen) return null

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit?.({
            customerName: customerName.trim(),
            customerPhone: customerPhone.trim(),
            guestCount,
        })
        // reset
        setCustomerName('')
        setCustomerPhone('')
        setGuestCount(0)
        onClose?.()
    }

    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) onClose?.()
    }

    return (
        <div
            onClick={handleBackdropClick}
            className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4'
        >
            <div className='w-full max-w-md bg-[#1f1f3d] rounded-2xl border border-[#33335b] shadow-2xl overflow-hidden'>
                {/* Header */}
                <div className='flex items-center justify-between px-6 py-4 border-b border-[#33335b]'>
                    <h2 className='text-[#f5f5f5] text-lg font-semibold'>Create Order</h2>
                    <button
                        onClick={onClose}
                        className='text-[#7c7ca8] hover:text-[#f5f5f5] transition-colors cursor-pointer'
                        aria-label='Close'
                    >
                        <IoClose size={22} />
                    </button>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className='px-6 py-5 space-y-4'>
                    {/* Customer Name */}
                    <div>
                        <label className='block text-[#f5f5f5] text-sm font-medium mb-2'>
                            Customer Name
                        </label>
                        <input
                            type='text'
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder='Enter customer name'
                            required
                            className='w-full bg-[#1a1a47] border border-[#33335b] focus:border-[#f6b100] text-[#f5f5f5] text-sm rounded-lg px-4 py-3 outline-none transition-colors placeholder:text-[#7c7ca8]'
                        />
                    </div>

                    {/* Customer Phone */}
                    <div>
                        <label className='block text-[#f5f5f5] text-sm font-medium mb-2'>
                            Customer Phone
                        </label>
                        <input
                            type='tel'
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            placeholder='+91-9999999999'
                            required
                            className='w-full bg-[#1a1a47] border border-[#33335b] focus:border-[#f6b100] text-[#f5f5f5] text-sm rounded-lg px-4 py-3 outline-none transition-colors placeholder:text-[#7c7ca8]'
                        />
                    </div>

                    {/* Guest counter */}
                    <div>
                        <label className='block text-[#f5f5f5] text-sm font-medium mb-2'>
                            Guest
                        </label>
                        <div className='flex items-center justify-between bg-[#1a1a47] border border-[#33335b] rounded-lg px-4 py-3'>
                            <button
                                type='button'
                                onClick={() => setGuestCount((c) => Math.max(0, c - 1))}
                                className='text-[#f6b100] hover:text-[#ffc424] transition-colors cursor-pointer p-1'
                                aria-label='Decrease guests'
                            >
                                <FaMinus size={14} />
                            </button>
                            <span className='text-[#f5f5f5] text-sm font-semibold'>
                                {guestCount} Person
                            </span>
                            <button
                                type='button'
                                onClick={() => setGuestCount((c) => c + 1)}
                                className='text-[#f6b100] hover:text-[#ffc424] transition-colors cursor-pointer p-1'
                                aria-label='Increase guests'
                            >
                                <FaPlus size={14} />
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type='submit'
                        className='w-full bg-[#f6b100] hover:bg-[#ffc424] text-[#1a1a47] text-sm font-bold py-3 rounded-lg transition-colors cursor-pointer mt-2'
                    >
                        Create Order
                    </button>
                </form>
            </div>
        </div>
    )
}

export default CreateOrderModal
