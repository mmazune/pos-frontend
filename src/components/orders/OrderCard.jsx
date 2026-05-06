import React from 'react'

const getStatusStyles = (status) => {
    const statusMap = {
        'In Progress': {
            badge: 'bg-[#4a3a1a] text-[#f6b100] border-[#f6b100]',
            dot: 'bg-[#f6b100]'
        },
        'Ready': {
            badge: 'bg-[#1a4a2a] text-[#4ade80] border-[#4ade80]',
            dot: 'bg-[#4ade80]'
        },
        'Completed': {
            badge: 'bg-[#1a3a4a] text-[#3b82f6] border-[#3b82f6]',
            dot: 'bg-[#3b82f6]'
        },
        'Pending': {
            badge: 'bg-[#3a2a1a] text-[#94a3b8] border-[#94a3b8]',
            dot: 'bg-[#94a3b8]'
        }
    }
    return statusMap[status] || {
        badge: 'bg-[#3a2a1a] text-[#94a3b8] border-[#94a3b8]',
        dot: 'bg-[#94a3b8]'
    }
}

const getInitials = (name) => {
    return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
}

const OrderCard = ({ order }) => {
    if (!order) return null

    const statusStyles = getStatusStyles(order.status)
    const initials = getInitials(order.customer)

    return (
        <div className='w-full bg-[#2a2a4d] rounded-xl border border-[#3d3d6b] hover:border-[#4d4d7b] transition-all duration-200 overflow-hidden group'>
            {/* Main horizontal layout */}
            <div className='flex items-center gap-4 p-4'>
                {/* Left: Yellow rounded square initials badge */}
                <div className='flex-shrink-0 w-14 h-14 bg-[#f6b100] rounded-lg flex items-center justify-center'>
                    <span className='text-[#1a1a47] font-bold text-sm'>{initials}</span>
                </div>

                {/* Middle-left: Customer info and metadata */}
                <div className='flex-1 min-w-0'>
                    <h2 className='text-[#f5f5f5] text-sm font-semibold truncate'>
                        {order.customer}
                    </h2>
                    <div className='flex gap-2 text-[#7c7ca8] text-xs mt-1'>
                        <span>{order.orderNumber}</span>
                        <span>•</span>
                        <span>{order.diningMode}</span>
                        <span>•</span>
                        <span className='text-[#94a3b8]'>{order.date}</span>
                    </div>
                </div>

                {/* Right section: Status badge and item count */}
                <div className='flex-shrink-0 flex flex-col items-end gap-2'>
                    {/* Status badge */}
                    <span className={`px-3 py-1.5 rounded-full text-[11px] font-bold border ${statusStyles.badge}`}>
                        {order.status}
                    </span>

                    {/* Status indicator dot + text */}
                    <div className='flex items-center gap-1.5'>
                        <div className={`w-1.5 h-1.5 rounded-full ${statusStyles.dot}`}></div>
                        <span className='text-[#7c7ca8] text-[10px]'>{order.statusText}</span>
                    </div>
                </div>

                {/* Item count on far right */}
                <div className='flex-shrink-0 text-right'>
                    <p className='text-[#f6b100] font-bold text-sm'>{order.itemCount}</p>
                    <p className='text-[#7c7ca8] text-[10px]'>items</p>
                </div>
            </div>

            {/* Horizontal divider */}
            <div className='h-px bg-[#3d3d6b]'></div>

            {/* Bottom row: Total */}
            <div className='flex items-center justify-between px-4 py-3 bg-[#1f1f3a]'>
                <span className='text-[#7c7ca8] text-sm font-medium'>Total</span>
                <span className='text-[#f5f5f5] text-sm font-bold'>${order.total.toFixed(2)}</span>
            </div>
        </div>
    )
}

export default OrderCard  