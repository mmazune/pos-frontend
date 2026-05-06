import React, { useState } from 'react'
import OrderCard from '../components/orders/OrderCard'
import BackButton from '../components/shared/BackButton'

const Orders = () => {
    const [activeFilter, setActiveFilter] = useState('All')

    const sampleOrders = [
        {
            id: 'ORD001',
            customer: 'John Doe',
            orderNumber: '#101',
            diningMode: 'Dine in',
            date: 'January 18, 2025',
            time: '11:35 AM',
            status: 'In Progress',
            statusText: 'Preparing...',
            itemCount: 4,
            total: 45.99
        },
        {
            id: 'ORD002',
            customer: 'Emily Carter',
            orderNumber: '#102',
            diningMode: 'Takeout',
            date: 'January 18, 2025',
            time: '12:05 PM',
            status: 'Ready',
            statusText: 'Ready to serve',
            itemCount: 3,
            total: 28.49
        },
        {
            id: 'ORD003',
            customer: 'Marcus Nguyen',
            orderNumber: '#103',
            diningMode: 'Delivery',
            date: 'January 18, 2025',
            time: '12:55 PM',
            status: 'Completed',
            statusText: 'Delivered',
            itemCount: 5,
            total: 52.29
        },
        {
            id: 'ORD004',
            customer: 'Olivia Brooks',
            orderNumber: '#104',
            diningMode: 'Dine in',
            date: 'January 18, 2025',
            time: '1:20 PM',
            status: 'In Progress',
            statusText: 'Being prepared',
            itemCount: 6,
            total: 68.49
        },
        {
            id: 'ORD005',
            customer: 'Avery Patel',
            orderNumber: '#105',
            diningMode: 'Takeout',
            date: 'January 18, 2025',
            time: '1:45 PM',
            status: 'Ready',
            statusText: 'Ready to serve',
            itemCount: 4,
            total: 39.79
        },
        {
            id: 'ORD006',
            customer: 'Sophia Rodriguez',
            orderNumber: '#106',
            diningMode: 'Dine in',
            date: 'January 18, 2025',
            time: '2:10 PM',
            status: 'Completed',
            statusText: 'Delivered',
            itemCount: 7,
            total: 72.99
        },
        {
            id: 'ORD007',
            customer: 'Daniel Kim',
            orderNumber: '#107',
            diningMode: 'Delivery',
            date: 'January 18, 2025',
            time: '2:30 PM',
            status: 'In Progress',
            statusText: 'Being prepared',
            itemCount: 8,
            total: 85.25
        },
        {
            id: 'ORD008',
            customer: 'Mia Johnson',
            orderNumber: '#108',
            diningMode: 'Takeout',
            date: 'January 18, 2025',
            time: '2:50 PM',
            status: 'Ready',
            statusText: 'Ready to serve',
            itemCount: 3,
            total: 32.99
        },
        {
            id: 'ORD009',
            customer: 'Ethan Miller',
            orderNumber: '#109',
            diningMode: 'Dine in',
            date: 'January 18, 2025',
            time: '3:15 PM',
            status: 'Completed',
            statusText: 'Delivered',
            itemCount: 2,
            total: 24.49
        },
        {
            id: 'ORD010',
            customer: 'Isabella Sanchez',
            orderNumber: '#110',
            diningMode: 'Delivery',
            date: 'January 18, 2025',
            time: '3:40 PM',
            status: 'In Progress',
            statusText: 'Preparing...',
            itemCount: 9,
            total: 95.99
        },
        {
            id: 'ORD011',
            customer: 'Noah Wright',
            orderNumber: '#111',
            diningMode: 'Dine in',
            date: 'January 19, 2025',
            time: '5:05 PM',
            status: 'Ready',
            statusText: 'Ready to serve',
            itemCount: 5,
            total: 55.75
        },
        {
            id: 'ORD012',
            customer: 'Grace Turner',
            orderNumber: '#112',
            diningMode: 'Takeout',
            date: 'January 19, 2025',
            time: '5:20 PM',
            status: 'Completed',
            statusText: 'Delivered',
            itemCount: 6,
            total: 62.49
        },
        {
            id: 'ORD013',
            customer: 'Liam Chen',
            orderNumber: '#113',
            diningMode: 'Delivery',
            date: 'January 19, 2025',
            time: '5:55 PM',
            status: 'In Progress',
            statusText: 'Being prepared',
            itemCount: 7,
            total: 74.99
        },
        {
            id: 'ORD014',
            customer: 'Ava Collins',
            orderNumber: '#114',
            diningMode: 'Dine in',
            date: 'January 19, 2025',
            time: '6:20 PM',
            status: 'Ready',
            statusText: 'Ready to serve',
            itemCount: 4,
            total: 48.99
        },
        {
            id: 'ORD015',
            customer: 'Benjamin Reed',
            orderNumber: '#115',
            diningMode: 'Takeout',
            date: 'January 19, 2025',
            time: '6:45 PM',
            status: 'Completed',
            statusText: 'Delivered',
            itemCount: 8,
            total: 92.49
        },
        {
            id: 'ORD016',
            customer: 'Ella Foster',
            orderNumber: '#116',
            diningMode: 'Dine in',
            date: 'January 19, 2025',
            time: '7:10 PM',
            status: 'In Progress',
            statusText: 'Preparing...',
            itemCount: 5,
            total: 58.25
        },
        {
            id: 'ORD017',
            customer: 'Caleb Morgan',
            orderNumber: '#117',
            diningMode: 'Delivery',
            date: 'January 19, 2025',
            time: '7:35 PM',
            status: 'Ready',
            statusText: 'Ready to serve',
            itemCount: 6,
            total: 65.49
        },
        {
            id: 'ORD018',
            customer: 'Chloe Rivera',
            orderNumber: '#118',
            diningMode: 'Takeout',
            date: 'January 19, 2025',
            time: '8:00 PM',
            status: 'Completed',
            statusText: 'Delivered',
            itemCount: 3,
            total: 35.99
        },
        {
            id: 'ORD019',
            customer: 'Henry Brooks',
            orderNumber: '#119',
            diningMode: 'Dine in',
            date: 'January 20, 2025',
            time: '8:20 PM',
            status: 'Ready',
            statusText: 'Ready to serve',
            itemCount: 4,
            total: 42.99
        },
        {
            id: 'ORD020',
            customer: 'Natalie Green',
            orderNumber: '#120',
            diningMode: 'Delivery',
            date: 'January 20, 2025',
            time: '8:45 PM',
            status: 'In Progress',
            statusText: 'Being prepared',
            itemCount: 7,
            total: 78.25
        }
    ]

    const filteredOrders = activeFilter === 'All'
        ? sampleOrders
        : sampleOrders.filter(order => order.status === activeFilter)

    return (
        <section className='bg-[#1a1a47] h-[calc(93vh-5rem)] overflow-y-auto scrollbar-hide'>
            <div className='flex items-center justify-between px-10 py-4'>
                <div className='flex items-center gap-4'>
                    <BackButton />
                </div>
                <h1 className='text-[#f5f5f5] text-2xl font-bold tracking-wider'>Orders</h1>
                <div className='flex items-center justify-around gap-4 mt-2'>
                    <button
                        onClick={() => setActiveFilter('All')}
                        className={`text-lg rounded-lg px-5 py-2 font-semibold transition-all ${activeFilter === 'All'
                            ? 'bg-[#f6b100] text-[#1a1a47]'
                            : 'text-[#ababab] bg-[#3a3a6a] hover:bg-[#4a4a7a]'
                            }`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setActiveFilter('In Progress')}
                        className={`text-lg rounded-lg px-5 py-2 font-semibold transition-all ${activeFilter === 'In Progress'
                            ? 'bg-[#f6b100] text-[#1a1a47]'
                            : 'text-[#ababab] bg-[#3a3a6a] hover:bg-[#4a4a7a]'
                            }`}
                    >
                        In Progress
                    </button>
                    <button
                        onClick={() => setActiveFilter('Ready')}
                        className={`text-lg rounded-lg px-5 py-2 font-semibold transition-all ${activeFilter === 'Ready'
                            ? 'bg-[#4ade80] text-[#1a1a47]'
                            : 'text-[#ababab] bg-[#3a3a6a] hover:bg-[#4a4a7a]'
                            }`}
                    >
                        Ready
                    </button>
                    <button
                        onClick={() => setActiveFilter('Completed')}
                        className={`text-lg rounded-lg px-5 py-2 font-semibold transition-all ${activeFilter === 'Completed'
                            ? 'bg-[#3b82f6] text-[#f5f5f5]'
                            : 'text-[#ababab] bg-[#3a3a6a] hover:bg-[#4a4a7a]'
                            }`}
                    >
                        Completed
                    </button>
                </div>
            </div>

            <div className='px-10 py-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'>
                {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                        <OrderCard key={order.id} order={order} />
                    ))
                ) : (
                    <p className='text-[#7c7ca8] text-center py-8 col-span-full'>No orders found</p>
                )}
            </div>
        </section>
    )
}

export default Orders