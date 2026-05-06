import React from 'react'
import { MdOutlineTableBar } from 'react-icons/md'
import { FaUsers } from 'react-icons/fa'

const getStatusStyles = (status) => {
    const statusMap = {
        'Available': {
            badge: 'bg-[#1a4a2a] text-[#4ade80] border-[#4ade80]',
            dot: 'bg-[#4ade80]',
            accent: 'text-[#4ade80]'
        },
        'Booked': {
            badge: 'bg-[#4a3a1a] text-[#f6b100] border-[#f6b100]',
            dot: 'bg-[#f6b100]',
            accent: 'text-[#f6b100]'
        },
        'Reserved': {
            badge: 'bg-[#1a3a4a] text-[#3b82f6] border-[#3b82f6]',
            dot: 'bg-[#3b82f6]',
            accent: 'text-[#3b82f6]'
        },
        'Cleaning': {
            badge: 'bg-[#3a2a1a] text-[#94a3b8] border-[#94a3b8]',
            dot: 'bg-[#94a3b8]',
            accent: 'text-[#94a3b8]'
        }
    }
    return statusMap[status] || statusMap['Available']
}

const getInitials = (name) => {
    if (!name) return '--'
    return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
}

const TableCard = ({ table }) => {
    if (!table) return null

    const styles = getStatusStyles(table.status)
    const isAvailable = table.status === 'Available'
    const initials = getInitials(table.customer)

    return (
        <div className='w-full bg-[#2a2a4d] rounded-xl border border-[#3d3d6b] hover:border-[#4d4d7b] transition-all duration-200 overflow-hidden group cursor-pointer'>
            {/* Header */}
            <div className='flex items-center justify-between px-4 pt-4'>
                <div className='flex items-center gap-2 text-[#f5f5f5]'>
                    <MdOutlineTableBar size={18} className={styles.accent} />
                    <h2 className='text-sm font-semibold tracking-wide'>
                        Table <span className='text-[#f6b100]'>{table.tableNumber}</span>
                    </h2>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${styles.badge}`}>
                    {table.status}
                </span>
            </div>

            {/* Body */}
            <div className='flex items-center gap-4 px-4 py-4'>
                {/* Initials / placeholder badge */}
                <div
                    className={`flex-shrink-0 w-14 h-14 rounded-lg flex items-center justify-center ${isAvailable ? 'bg-[#1f1f3a] border border-dashed border-[#3d3d6b]' : 'bg-[#f6b100]'
                        }`}
                >
                    <span
                        className={`font-bold text-sm ${isAvailable ? 'text-[#7c7ca8]' : 'text-[#1a1a47]'}`}
                    >
                        {isAvailable ? '--' : initials}
                    </span>
                </div>

                {/* Info */}
                <div className='flex-1 min-w-0'>
                    <p className='text-[10px] uppercase tracking-wider text-[#7c7ca8]'>Customer</p>
                    <h3 className='text-[#f5f5f5] text-sm font-semibold truncate'>
                        {isAvailable ? 'No reservation' : table.customer}
                    </h3>
                    <div className='flex items-center gap-1.5 mt-1'>
                        <div className={`w-1.5 h-1.5 rounded-full ${styles.dot}`}></div>
                        <span className='text-[#7c7ca8] text-[10px]'>
                            {isAvailable ? 'Ready to seat' : table.statusText}
                        </span>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className='h-px bg-[#3d3d6b]'></div>

            {/* Footer */}
            <div className='flex items-center justify-between px-4 py-3 bg-[#1f1f3a]'>
                <div className='flex items-center gap-2 text-[#7c7ca8] text-xs font-medium'>
                    <FaUsers size={12} />
                    <span>Seats</span>
                </div>
                <span className='text-[#f5f5f5] text-sm font-bold'>
                    <span className={styles.accent}>{table.seats}</span>
                    <span className='text-[#7c7ca8] font-normal'> people</span>
                </span>
            </div>
        </div>
    )
}

export default TableCard
