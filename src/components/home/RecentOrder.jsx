import React, { useState } from 'react';
import { FaSearch } from "react-icons/fa";
import OrderList from './OrderList';

const RecentOrder = () => {
    const [searchTerm, setSearchTerm] = useState("");

    // Mock data for different orders
    const orders = [
        { id: "#12541", customer: "Alex Johnson", item: "Grilled Chicken Burger", status: "Completed", total: 12.99, time: "2 mins ago" },
        { id: "#12542", customer: "Maria Garcia", item: "Margherita Pizza", status: "Pending", total: 15.50, time: "5 mins ago" },
        { id: "#12543", customer: "James Wilson", item: "Beef Tacos", status: "Preparing", total: 9.99, time: "10 mins ago" },
        { id: "#12544", customer: "Sarah Smith", item: "Pasta Carbonara", status: "Completed", total: 13.00, time: "15 mins ago" },
        { id: "#12545", customer: "Robert Brown", item: "Caesar Salad", status: "Cancelled", total: 8.50, time: "22 mins ago" },
        { id: "#12546", customer: "Emily Davis", item: "Sushi Platter", status: "Completed", total: 22.00, time: "30 mins ago" },
    ];

    // Filter logic
    const filteredOrders = orders.filter(order => 
        order.customer.toLowerCase().includes(searchTerm.toLowerCase()) || 
        order.id.includes(searchTerm)
    );

    return (
        <div className='px-8 mt-6'>
            {/* Darkened background to match your theme, adjusted text to light */}
            <div className='bg-[#1f1f3d] h-[600px] rounded-3xl w-full border border-[#33335b] shadow-xl overflow-hidden flex flex-col'>
                <div className='flex justify-between items-center px-6 py-5'>
                    <h1 className='text-[#f5f5f5] text-lg font-semibold tracking-wide'>Recent Orders</h1>
                    <a href='#' className='text-[#f6b100] text-sm font-semibold hover:underline'>View all</a>
                </div>

                {/* Search Bar */}
                <div className='flex items-center gap-4 bg-[#1a1a47] rounded-2xl px-6 py-3 mx-6 border border-[#33335b]'>
                    <FaSearch className='text-[#7c7ca8]' />
                    <input 
                        type="text"
                        placeholder="Search by name or order ID..."
                        className='bg-transparent outline-none text-[#f5f5f5] w-full text-sm'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Order List Container */}
                <div className='mt-4 px-6 pb-6 flex-1 overflow-y-auto no-scrollbar space-y-3'>
                    <style>{`
                        .no-scrollbar::-webkit-scrollbar { display: none; }
                        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                    `}</style>
                    
                    {filteredOrders.length > 0 ? (
                        filteredOrders.map((order) => (
                            <OrderList key={order.id} order={order} />
                        ))
                    ) : (
                        <p className='text-[#7c7ca8] text-center mt-10'>No orders found.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecentOrder;