import React from 'react'
import Greetings from '../components/home/Greetings'
import MiniCard from '../components/home/MiniCard'
import RecentOrder from '../components/home/RecentOrder'
import { BsCashCoin } from 'react-icons/bs'
import { GrCompliance, GrInProgress } from 'react-icons/gr'
import PopularDishes from '../components/home/PopularDishes'


const Home = () => {
    return (
        <section className='bg-[#1a1a47] h-[calc(93vh-5rem)] overflow-hidden flex gap-3'>
        {/* left div*/}
        <div className="flex-[3] bg-[#1a1a47]">
            <Greetings />
            <div className='flex items-center w-full gap-3 px-8 mt-5'>
                <MiniCard title="Orders completed" icon={<GrCompliance />} number={100} footerNumber={16}/>
                <MiniCard  title="In Progress" icon={<GrInProgress />} number={50} footerNumber={23}/>
            </div>
            <RecentOrder />
        </div>
        {/* right div*/}
        <div className="flex-[2] bg-[#2a2a67]">
            <PopularDishes />
        </div>
        </section>
    )
}

export default Home