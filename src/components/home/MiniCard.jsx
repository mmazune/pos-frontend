import React from 'react'

const MiniCard = ({ title, icon, number, footerNumber }) => {
    return (
        <div className='bg-[#e0e0e0] py-5 px-5 rounded-lg w-[50%] h-[10rem]'>
            <div className='flex items-start justify-between'> 
                <h1 className='text-[#333333] text-lg font-semibold tracking-wide'>{title}</h1>
                <button className={`${title === "Orders completed" ? "bg-[#02ca3a]" : "bg-[#f6b100]"} p-3 rounded-lg text-white text-2xl`}>{icon}</button>
            </div>
            <div>
                <h1 className='text-[#333333] text-4xl font-bold mt-5'>{number}</h1>
                <h1 className='text-[#333333] text-lg mt-2'><span className='text-[#02ca3a]'>{footerNumber}%</span> than yesterday</h1>
            </div>
        </div>
    )
}

export default MiniCard