import React from 'react';

const OrderList = ({ order }) => {
    // Helper to style the status badges
    const getStatusStyles = (status) => {
        switch (status) {
            case 'Completed': return 'bg-green-500/10 text-green-400 border-green-500/20';
            case 'Pending': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
            case 'Preparing': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
            case 'Cancelled': return 'bg-red-500/10 text-red-400 border-red-500/20';
            default: return 'bg-gray-500/10 text-gray-400';
        }
    };

    return (
        <div className='flex items-center justify-between bg-[#2a2a4d] p-4 rounded-2xl border border-transparent hover:border-[#3d3d6b] transition-all duration-200 group'>
            <div className='flex items-center gap-4'>
                {/* Visual Avatar / ID Circle */}
                <div className='w-10 h-10 rounded-full bg-[#1a1a47] flex items-center justify-center text-[10px] font-bold text-[#7c7ca8] border border-[#33335b] group-hover:border-[#f6b100] transition-colors'>
                    ID
                </div>
                
                <div>
                    <div className='flex items-center gap-2'>
                        <h2 className='text-[#f5f5f5] text-sm font-semibold'>{order.customer}</h2>
                        <span className='text-[#7c7ca8] text-[10px] font-mono'>{order.id}</span>
                    </div>
                    <p className='text-[#7c7ca8] text-xs'>{order.item}</p>
                </div>
            </div>

            <div className='flex flex-col items-end gap-1'>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusStyles(order.status)}`}>
                    {order.status}
                </span>
                <div className='flex items-center gap-3'>
                    <p className='text-[#7c7ca8] text-[10px]'>{order.time}</p>
                    <p className='text-[#f6b100] text-sm font-bold'>${order.total.toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
};

export default OrderList;