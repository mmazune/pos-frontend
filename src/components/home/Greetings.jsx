import React, { useState, useEffect } from 'react';

const Greetings = () => {
    const [dateTime, setDateTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setDateTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Configuration for different times of the day
    const getTimeData = () => {
        const hour = dateTime.getHours();
        
        if (hour >= 5 && hour < 12) {
            return {
                greeting: 'Good morning',
                subtitle: 'Start your day with energy!',
                icon: '☀️',
                color: 'text-yellow-400'
            };
        } else if (hour >= 12 && hour < 17) {
            return {
                greeting: 'Good afternoon',
                subtitle: 'Keep up the great momentum!',
                icon: '🌤️',
                color: 'text-orange-400'
            };
        } else if (hour >= 17 && hour < 21) {
            return {
                greeting: 'Good evening',
                subtitle: 'Finish the day strong!',
                icon: '🌅',
                color: 'text-pink-400'
            };
        } else {
            return {
                greeting: 'Good night',
                subtitle: 'Time to wind down and rest.',
                icon: '🌙',
                color: 'text-indigo-400'
            };
        }
    };

    const { greeting, subtitle, icon, color } = getTimeData();

    const formatDate = (date) => {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString(undefined, options);
    };

    const formatTime = (date) =>
        `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`;

    return (
        <div className='flex justify-between items-center px-8 mt-5'>
            <div className='flex items-center gap-4'>
                {/* Dynamic Icon with a subtle glow effect */}
                <div className={`text-4xl ${color} drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]`}>
                    {icon}
                </div>
                
                <div>
                    <h1 className='text-[#f5f5f5] text-2xl font-semibold tracking-wide'>
                        {greeting}
                    </h1>
                    <p className='text-[#ababab] text-sm transition-all duration-500'>
                        {subtitle}
                    </p>
                </div>
            </div>

            <div className='text-right'>
                <h1 className='text-[#f5f5f5] text-3xl font-bold tracking-wide tabular-nums'>
                    {formatTime(dateTime)}
                </h1>
                <p className='text-[#ababab] text-sm'>{formatDate(dateTime)}</p>
            </div>
        </div>
    );
};

export default Greetings;