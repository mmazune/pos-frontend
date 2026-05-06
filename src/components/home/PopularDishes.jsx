import React from 'react';

const dishes = [
    { id: 1, name: 'Grilled Chicken Burger', category: 'Burgers', price: 12.99, orders: 240, rating: 4.8, image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=200&h=200&fit=crop', trend: 'up' },
    { id: 2, name: 'Margherita Pizza', category: 'Pizza', price: 15.50, orders: 198, rating: 4.7, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=200&h=200&fit=crop', trend: 'up' },
    { id: 3, name: 'Beef Tacos', category: 'Mexican', price: 9.99, orders: 175, rating: 4.6, image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&h=200&fit=crop', trend: 'down' },
    { id: 4, name: 'Pasta Carbonara', category: 'Pasta', price: 13.00, orders: 160, rating: 4.5, image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=200&h=200&fit=crop', trend: 'up' },
    { id: 5, name: 'Caesar Salad', category: 'Salads', price: 8.50, orders: 134, rating: 4.4, image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=200&h=200&fit=crop', trend: 'down' },
    { id: 6, name: 'Sushi Platter', category: 'Japanese', price: 22.00, orders: 120, rating: 4.9, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&h=200&fit=crop', trend: 'up' },
    { id: 7, name: 'Steak Frites', category: 'Steakhouse', price: 28.50, orders: 95, rating: 4.7, image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=200&h=200&fit=crop', trend: 'up' },
    { id: 8, name: 'Vegetable Stir-fry', category: 'Asian', price: 11.50, orders: 88, rating: 4.3, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200&h=200&fit=crop', trend: 'down' },
    { id: 9, name: 'Lamb Chops', category: 'Grill', price: 24.99, orders: 76, rating: 4.8, image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop', trend: 'up' },
    { id: 10, name: 'Chocolate Lava Cake', category: 'Dessert', price: 7.99, orders: 210, rating: 4.9, image: 'https://images.unsplash.com/photo-1600326145308-d7d5a04f4ce6?q=80&w=400&h=400&auto=format&fit=crop', trend: 'up' },
    { id: 11, name: 'Lobster Roll', category: 'Seafood', price: 19.50, orders: 65, rating: 4.6, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&h=200&fit=crop', trend: 'up' },
    { id: 12, name: 'Avocado Toast', category: 'Breakfast', price: 10.50, orders: 145, rating: 4.5, image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=200&h=200&fit=crop', trend: 'down' },
];

const PopularDishes = () => {
    return (
        <div className='mt-6 pr-3 pl-3 h-[calc(100%-3rem)] flex flex-col'>
            {/* Component Header */}
            <div className='flex justify-between items-center px-6 py-4'>
                <h1 className='text-[#f5f5f5] text-lg font-semibold tracking-wide'>Popular Dishes</h1>
                <a href='#' className='text-[#f6b100] text-sm font-semibold hover:underline'>View all</a>
            </div>

            {/* Table Header */}
            <div className='grid grid-cols-6 px-6 pb-3 text-xs font-semibold text-[#7c7ca8] uppercase tracking-wider'>
                <span className='text-center'>#</span>
                <span className='col-span-2 ml-4'>Dish</span>
                <span className='text-center'>Price</span>
                <span className='text-center'>Orders</span>
                <span className='text-center'>Rating</span>
            </div>

            {/* Scrollable Container with No Scrollbar */}
            <div className='flex-1 overflow-y-auto no-scrollbar py-4 px-6 space-y-3 rounded-2xl border border-[#33335b] mt-3'>
                <style>{`
                    .no-scrollbar::-webkit-scrollbar { display: none; }
                    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                `}</style>

                {dishes.map((dish, index) => (
                    <div
                        key={dish.id}
                        className='grid grid-cols-6 items-center bg-[#1f1f3d] hover:bg-[#2a2a4d] transition-all duration-200 rounded-2xl px-4 py-3 border border-transparent hover:border-[#3d3d6b]'
                    >
                        {/* Rank */}
                        <p className='text-[#7c7ca8] text-xs font-mono text-center'>
                            {(index + 1).toString().padStart(2, '0')}
                        </p>

                        {/* Dish Branding */}
                        <div className='col-span-2 flex items-center gap-4'>
                            <div className='w-12 h-12 rounded-xl overflow-hidden shadow-lg flex-shrink-0'>
                                <img 
                                    src={dish.image} 
                                    alt={dish.name}
                                    className='w-full h-full object-cover'
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/100?text=Food'; }}
                                />
                            </div>
                            <div className='min-w-0'>
                                <p className='text-[#f5f5f5] text-sm font-semibold truncate'>{dish.name}</p>
                                <p className='text-[#7c7ca8] text-[10px] uppercase tracking-tight'>{dish.category}</p>
                            </div>
                        </div>

                        {/* Price */}
                        <p className='text-[#f6b100] text-sm font-bold text-center'>${dish.price.toFixed(2)}</p>

                        {/* Order Stats */}
                        <div className='flex flex-col items-center justify-center'>
                            <p className='text-[#f5f5f5] text-sm font-medium'>{dish.orders}</p>
                            <span className={`text-[10px] flex items-center ${dish.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                                {dish.trend === 'up' ? '▲' : '▼'} 
                                <span className='ml-0.5'>{dish.trend === 'up' ? '+12%' : '-5%'}</span>
                            </span>
                        </div>

                        {/* Star Rating */}
                        <div className='flex items-center justify-center gap-1.5 bg-[#141432] py-1 px-2 rounded-full w-fit mx-auto'>
                            <span className='text-yellow-400 text-xs'>★</span>
                            <p className='text-[#f5f5f5] text-xs font-bold'>{dish.rating}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PopularDishes;