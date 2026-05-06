import React, { useState } from 'react'
import BackButton from '../components/shared/BackButton'
import TableCard from '../components/tables/TableCard'

const Tables = () => {
    const [activeFilter, setActiveFilter] = useState('All')

    const sampleTables = [
        { id: 'T01', tableNumber: '01', seats: 2, status: 'Available' },
        { id: 'T02', tableNumber: '02', seats: 4, status: 'Booked', customer: 'John Doe', statusText: 'Dining in' },
        { id: 'T03', tableNumber: '03', seats: 6, status: 'Reserved', customer: 'Emily Carter', statusText: 'Arriving 7:30 PM' },
        { id: 'T04', tableNumber: '04', seats: 2, status: 'Cleaning', customer: 'Marcus Nguyen', statusText: 'Resetting table' },
        { id: 'T05', tableNumber: '05', seats: 8, status: 'Available' },
        { id: 'T06', tableNumber: '06', seats: 4, status: 'Booked', customer: 'Olivia Brooks', statusText: 'Order placed' },
        { id: 'T07', tableNumber: '07', seats: 2, status: 'Reserved', customer: 'Avery Patel', statusText: 'Arriving 8:00 PM' },
        { id: 'T08', tableNumber: '08', seats: 6, status: 'Booked', customer: 'Sophia Rodriguez', statusText: 'Awaiting bill' },
        { id: 'T09', tableNumber: '09', seats: 4, status: 'Available' },
        { id: 'T10', tableNumber: '10', seats: 10, status: 'Booked', customer: 'Daniel Kim', statusText: 'Dining in' },
        { id: 'T11', tableNumber: '11', seats: 2, status: 'Cleaning', customer: 'Mia Johnson', statusText: 'Resetting table' },
        { id: 'T12', tableNumber: '12', seats: 4, status: 'Reserved', customer: 'Ethan Miller', statusText: 'Arriving 8:30 PM' },
        { id: 'T13', tableNumber: '13', seats: 6, status: 'Available' },
        { id: 'T14', tableNumber: '14', seats: 4, status: 'Booked', customer: 'Isabella Sanchez', statusText: 'Dining in' },
        { id: 'T15', tableNumber: '15', seats: 2, status: 'Available' },
        { id: 'T16', tableNumber: '16', seats: 8, status: 'Reserved', customer: 'Noah Wright', statusText: 'Arriving 9:00 PM' },
    ]

    const filters = ['All', 'Available', 'Booked', 'Reserved', 'Cleaning']

    const filteredTables = activeFilter === 'All'
        ? sampleTables
        : sampleTables.filter(table => table.status === activeFilter)

    const getFilterStyles = (filter) => {
        if (activeFilter !== filter) {
            return 'text-[#ababab] bg-[#3a3a6a] hover:bg-[#4a4a7a]'
        }
        switch (filter) {
            case 'Available':
                return 'bg-[#4ade80] text-[#1a1a47]'
            case 'Reserved':
                return 'bg-[#3b82f6] text-[#f5f5f5]'
            case 'Cleaning':
                return 'bg-[#94a3b8] text-[#1a1a47]'
            case 'Booked':
            case 'All':
            default:
                return 'bg-[#f6b100] text-[#1a1a47]'
        }
    }

    return (
        <section className='bg-[#1a1a47] h-[calc(93vh-5rem)] overflow-y-auto scrollbar-hide'>
            <div className='flex items-center justify-between px-10 py-4'>
                <div className='flex items-center gap-4'>
                    <BackButton />
                </div>
                <h1 className='text-[#f5f5f5] text-2xl font-bold tracking-wider'>Tables</h1>
                <div className='flex items-center justify-around gap-4 mt-2'>
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`text-lg rounded-lg px-5 py-2 font-semibold transition-all ${getFilterStyles(filter)}`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            <div className='px-10 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'>
                {filteredTables.length > 0 ? (
                    filteredTables.map((table) => (
                        <TableCard key={table.id} table={table} />
                    ))
                ) : (
                    <p className='text-[#7c7ca8] text-center py-8 col-span-full'>No tables found</p>
                )}
            </div>
        </section>
    )
}

export default Tables
