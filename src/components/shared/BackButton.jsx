import React from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const BackButton = () => {

    const navigate = useNavigate();
    return(
        <div className='bg-[#1a1a47] rounded-[15px] p-3 cursor-pointer'>
            <button onClick={() => navigate(-1)} className='bg-[#025cca] text-[#f5f5f5] p-3 text-xl font-bold rounded-full '>
                <FaArrowLeft />
            </button>
        </div>
    )
}

export default BackButton