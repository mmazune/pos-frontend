import React, { useState } from 'react'
import { FaHome } from 'react-icons/fa';
import { MdOutlineReorder, MdOutlineTableBar } from 'react-icons/md';
import { MdRestaurantMenu } from 'react-icons/md';
import { BiSolidDish } from 'react-icons/bi';
import { useNavigate } from 'react-router-dom';
import CreateOrderModal from './CreateOrderModal';

{/*<BiSolidDish />*/ }

const BottomNav = () => {

    const navigate = useNavigate();
    const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

    const handleCreateOrder = (data) => {
        // Hook this up to your order context / API
        console.log('New order:', data);
    };

    return (
        <div className='fixed bottom-0 left-0 right-0 bg-[#000032] flex justify-around items-center p-2 h-[5rem] gap-3'>
            <button onClick={() => navigate("/")} className='flex items-center justify-center text-[#ababab] bg-[#1a1a47] w-[25%] py-1 rounded-[20px] cursor-pointer hover:bg-[#2a2a67]'><FaHome className="inline mr-4" size={15} /><p>Home</p></button>
            <button onClick={() => navigate("/orders")} className='flex items-center justify-center text-[#ababab] bg-[#1a1a47] w-[25%] py-1 rounded-[20px] cursor-pointer hover:bg-[#2a2a67]'><MdOutlineReorder className="inline mr-4" size={15} /><p>Orders</p></button>
            <button onClick={() => navigate("/tables")} className='flex items-center justify-center text-[#ababab] bg-[#1a1a47] w-[25%] py-1 rounded-[20px] cursor-pointer hover:bg-[#2a2a67]'><MdOutlineTableBar className="inline mr-4" size={15} /><p>Tables</p></button>
            <button onClick={() => navigate("/menu")} className='flex items-center justify-center text-[#ababab] bg-[#1a1a47] w-[25%] py-1 rounded-[20px] cursor-pointer hover:bg-[#2a2a67]'><MdRestaurantMenu className="inline mr-4" size={15} /><p>Menu</p></button>

            <button
                onClick={() => setIsOrderModalOpen(true)}
                className='absolute -top-5 left-1/2 -translate-x-1/2 bg-[#f6b100] rounded-full p-3 text-[#f5f5f5] flex items-center justify-center cursor-pointer transition-all duration-300 ease-out hover:-top-8 hover:scale-110 hover:shadow-[0_10px_20px_rgba(246,177,0,0.5)] active:scale-90'
            >
                <BiSolidDish size={30} />
            </button>

            <CreateOrderModal
                isOpen={isOrderModalOpen}
                onClose={() => setIsOrderModalOpen(false)}
                onSubmit={handleCreateOrder}
            />
        </div>
    )
}

export default BottomNav