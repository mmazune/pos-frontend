import React from 'react'
import { FaStar, FaFire, FaLeaf, FaPlus } from 'react-icons/fa'
import { MdOutlineTimer } from 'react-icons/md'

const getCategoryStyles = (category) => {
    const map = {
        Pizza: {
            badge: 'bg-[#4a3a1a] text-[#f6b100] border-[#f6b100]',
            accent: 'text-[#f6b100]',
            iconBg: 'bg-[#f6b100]'
        },
        Burger: {
            badge: 'bg-[#4a2a1a] text-[#fb923c] border-[#fb923c]',
            accent: 'text-[#fb923c]',
            iconBg: 'bg-[#fb923c]'
        },
        Sushi: {
            badge: 'bg-[#1a3a4a] text-[#3b82f6] border-[#3b82f6]',
            accent: 'text-[#3b82f6]',
            iconBg: 'bg-[#3b82f6]'
        },
        Pasta: {
            badge: 'bg-[#3a1a4a] text-[#c084fc] border-[#c084fc]',
            accent: 'text-[#c084fc]',
            iconBg: 'bg-[#c084fc]'
        },
        Salad: {
            badge: 'bg-[#1a4a2a] text-[#4ade80] border-[#4ade80]',
            accent: 'text-[#4ade80]',
            iconBg: 'bg-[#4ade80]'
        },
        Dessert: {
            badge: 'bg-[#4a1a3a] text-[#f472b6] border-[#f472b6]',
            accent: 'text-[#f472b6]',
            iconBg: 'bg-[#f472b6]'
        },
        Drinks: {
            badge: 'bg-[#1a4a4a] text-[#22d3ee] border-[#22d3ee]',
            accent: 'text-[#22d3ee]',
            iconBg: 'bg-[#22d3ee]'
        }
    }
    return map[category] || map.Pizza
}

const getStatusDot = (status) => {
    switch (status) {
        case 'Available':
            return { dot: 'bg-[#4ade80]', text: 'In stock' }
        case 'Limited':
            return { dot: 'bg-[#f6b100]', text: 'Limited' }
        case 'Out of Stock':
            return { dot: 'bg-[#94a3b8]', text: 'Sold out' }
        default:
            return { dot: 'bg-[#4ade80]', text: 'In stock' }
    }
}

const MenuCard = ({ item, onAdd }) => {
    if (!item) return null

    const styles = getCategoryStyles(item.category)
    const statusInfo = getStatusDot(item.status)
    const isOut = item.status === 'Out of Stock'

    return (
        <div className='w-full bg-[#2a2a4d] rounded-xl border border-[#3d3d6b] hover:border-[#4d4d7b] transition-all duration-200 overflow-hidden group flex flex-col'>
            {/* Header */}
            <div className='flex items-start gap-4 p-4'>
                {/* Dish image */}
                <div className='flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden shadow-lg ring-1 ring-[#3d3d6b]'>
                    <img
                        src={item.image}
                        alt={item.name}
                        className='w-full h-full object-cover'
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/100?text=Food' }}
                    />
                </div>

                {/* Title + meta */}
                <div className='flex-1 min-w-0'>
                    <div className='flex items-start justify-between gap-2'>
                        <h2 className='text-[#f5f5f5] text-sm font-semibold truncate'>
                            {item.name}
                        </h2>
                        <span className={`flex-shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold border ${styles.badge}`}>
                            {item.category}
                        </span>
                    </div>
                    <p className='text-[#7c7ca8] text-xs mt-1 line-clamp-2'>
                        {item.description}
                    </p>
                    <div className='flex items-center gap-3 mt-2 text-[10px] text-[#7c7ca8]'>
                        <div className='flex items-center gap-1'>
                            <FaStar size={10} className='text-[#f6b100]' />
                            <span className='text-[#f5f5f5] font-semibold'>{item.rating}</span>
                        </div>
                        <span>•</span>
                        <div className='flex items-center gap-1'>
                            <MdOutlineTimer size={12} />
                            <span>{item.prepTime} min</span>
                        </div>
                        {item.isSpicy && (
                            <>
                                <span>•</span>
                                <FaFire size={10} className='text-[#fb923c]' />
                            </>
                        )}
                        {item.isVeg && (
                            <>
                                <span>•</span>
                                <FaLeaf size={10} className='text-[#4ade80]' />
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className='h-px bg-[#3d3d6b]'></div>

            {/* Footer */}
            <div className='flex items-center justify-between px-4 py-3 bg-[#1f1f3a] mt-auto'>
                <div className='flex items-center gap-2'>
                    <div className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`}></div>
                    <span className='text-[#7c7ca8] text-[10px]'>{statusInfo.text}</span>
                </div>
                <div className='flex items-center gap-3'>
                    <span className='text-[#f5f5f5] text-sm font-bold'>
                        <span className={styles.accent}>$</span>{item.price.toFixed(2)}
                    </span>
                    <button
                        onClick={() => !isOut && onAdd?.(item)}
                        disabled={isOut}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${isOut
                            ? 'bg-[#3a3a6a] text-[#7c7ca8] cursor-not-allowed'
                            : 'bg-[#f6b100] text-[#1a1a47] hover:bg-[#ffc424]'
                            }`}
                    >
                        <FaPlus size={9} />
                        Add
                    </button>
                </div>
            </div>
        </div>
    )
}

export default MenuCard
