import React, { useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import BackButton from '../components/shared/BackButton'
import MenuCard from '../components/menu/MenuCard'

const Menu = () => {
    const [activeFilter, setActiveFilter] = useState('All')
    const [searchTerm, setSearchTerm] = useState('')

    const sampleMenu = [
        { id: 'M01', name: 'Margherita Pizza', category: 'Pizza', image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=200&h=200&fit=crop', price: 12.99, description: 'Classic tomato, mozzarella, fresh basil on a wood-fired crust.', prepTime: 18, rating: 4.8, status: 'Available', isVeg: true },
        { id: 'M02', name: 'Pepperoni Pizza', category: 'Pizza', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&h=200&fit=crop', price: 14.99, description: 'Loaded with pepperoni, mozzarella and our signature sauce.', prepTime: 20, rating: 4.7, status: 'Available', isSpicy: true },
        { id: 'M03', name: 'Classic Cheeseburger', category: 'Burger', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=200&h=200&fit=crop', price: 10.49, description: 'Angus beef patty, cheddar, lettuce, tomato, house sauce.', prepTime: 12, rating: 4.6, status: 'Available' },
        { id: 'M04', name: 'Spicy Chicken Burger', category: 'Burger', image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=200&h=200&fit=crop', price: 11.49, description: 'Crispy chicken, jalapeños, sriracha mayo, pickles.', prepTime: 14, rating: 4.5, status: 'Limited', isSpicy: true },
        { id: 'M05', name: 'Salmon Nigiri Set', category: 'Sushi', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&h=200&fit=crop', price: 18.99, description: 'Eight pieces of fresh salmon nigiri served with wasabi.', prepTime: 10, rating: 4.9, status: 'Available' },
        { id: 'M06', name: 'Dragon Roll', category: 'Sushi', image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=200&h=200&fit=crop', price: 16.49, description: 'Eel, cucumber and avocado topped with sweet glaze.', prepTime: 15, rating: 4.7, status: 'Available' },
        { id: 'M07', name: 'Spaghetti Carbonara', category: 'Pasta', image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=200&h=200&fit=crop', price: 13.99, description: 'Creamy egg sauce, pancetta, pecorino and black pepper.', prepTime: 16, rating: 4.6, status: 'Available' },
        { id: 'M08', name: 'Penne Arrabbiata', category: 'Pasta', image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=200&h=200&fit=crop', price: 11.99, description: 'Penne tossed in a fiery tomato, garlic and chili sauce.', prepTime: 14, rating: 4.4, status: 'Available', isSpicy: true, isVeg: true },
        { id: 'M09', name: 'Caesar Salad', category: 'Salad', image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=200&h=200&fit=crop', price: 9.49, description: 'Crisp romaine, parmesan, croutons and creamy caesar.', prepTime: 8, rating: 4.3, status: 'Available', isVeg: true },
        { id: 'M10', name: 'Greek Salad', category: 'Salad', image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200&h=200&fit=crop', price: 10.49, description: 'Tomato, cucumber, olives, red onion and feta.', prepTime: 7, rating: 4.5, status: 'Available', isVeg: true },
        { id: 'M11', name: 'Chocolate Lava Cake', category: 'Dessert', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=200&h=200&fit=crop', price: 7.99, description: 'Warm chocolate cake with a molten center, vanilla ice cream.', prepTime: 12, rating: 4.9, status: 'Available', isVeg: true },
        { id: 'M12', name: 'Tiramisu', category: 'Dessert', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200&h=200&fit=crop', price: 8.49, description: 'Espresso-soaked ladyfingers layered with mascarpone cream.', prepTime: 5, rating: 4.8, status: 'Limited', isVeg: true },
        { id: 'M13', name: 'Iced Latte', category: 'Drinks', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=200&h=200&fit=crop', price: 4.99, description: 'Double espresso shaken over ice with cold milk.', prepTime: 4, rating: 4.6, status: 'Available' },
        { id: 'M14', name: 'Fresh Lemonade', category: 'Drinks', image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=200&h=200&fit=crop', price: 3.99, description: 'House-squeezed lemons, mint and a touch of cane sugar.', prepTime: 3, rating: 4.7, status: 'Available', isVeg: true },
        { id: 'M15', name: 'Mango Smoothie', category: 'Drinks', image: 'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=200&h=200&fit=crop', price: 5.49, description: 'Ripe alphonso mango blended with yogurt and honey.', prepTime: 5, rating: 4.8, status: 'Out of Stock', isVeg: true },
        { id: 'M16', name: 'Truffle Mushroom Pizza', category: 'Pizza', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=200&h=200&fit=crop', price: 16.99, description: 'White sauce, wild mushrooms, mozzarella, truffle oil.', prepTime: 22, rating: 4.8, status: 'Available', isVeg: true },
    ]

    const filters = ['All', 'Pizza', 'Burger', 'Sushi', 'Pasta', 'Salad', 'Dessert', 'Drinks']

    const filteredMenu = sampleMenu.filter((item) => {
        const matchesCategory = activeFilter === 'All' || item.category === activeFilter
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
        return matchesCategory && matchesSearch
    })

    const getFilterStyles = (filter) => {
        if (activeFilter !== filter) {
            return 'text-[#ababab] bg-[#3a3a6a] hover:bg-[#4a4a7a]'
        }
        switch (filter) {
            case 'Salad':
                return 'bg-[#4ade80] text-[#1a1a47]'
            case 'Sushi':
                return 'bg-[#3b82f6] text-[#f5f5f5]'
            case 'Pasta':
                return 'bg-[#c084fc] text-[#1a1a47]'
            case 'Dessert':
                return 'bg-[#f472b6] text-[#1a1a47]'
            case 'Drinks':
                return 'bg-[#22d3ee] text-[#1a1a47]'
            case 'Burger':
                return 'bg-[#fb923c] text-[#1a1a47]'
            case 'Pizza':
            case 'All':
            default:
                return 'bg-[#f6b100] text-[#1a1a47]'
        }
    }

    const handleAdd = (item) => {
        // Hook up to cart/order context here
        console.log('Added to order:', item.name)
    }

    return (
        <section className='bg-[#1a1a47] h-[calc(93vh-5rem)] overflow-y-auto scrollbar-hide'>
            {/* Top bar */}
            <div className='flex items-center justify-between px-10 py-4'>
                <div className='flex items-center gap-4'>
                    <BackButton />
                </div>
                <h1 className='text-[#f5f5f5] text-2xl font-bold tracking-wider'>Menu</h1>
                <div className='relative'>
                    <FaSearch className='absolute left-3 top-1/2 -translate-y-1/2 text-[#7c7ca8]' size={14} />
                    <input
                        type='text'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder='Search dishes...'
                        className='bg-[#2a2a4d] border border-[#3d3d6b] focus:border-[#f6b100] text-[#f5f5f5] text-sm rounded-lg pl-10 pr-4 py-2 w-64 outline-none transition-colors placeholder:text-[#7c7ca8]'
                    />
                </div>
            </div>

            {/* Category filters */}
            <div className='px-10 pb-2 flex items-center gap-3 flex-wrap'>
                {filters.map((filter) => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`text-sm rounded-lg px-4 py-1.5 font-semibold transition-all ${getFilterStyles(filter)}`}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            {/* Menu grid */}
            <div className='px-10 py-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'>
                {filteredMenu.length > 0 ? (
                    filteredMenu.map((item) => (
                        <MenuCard key={item.id} item={item} onAdd={handleAdd} />
                    ))
                ) : (
                    <p className='text-[#7c7ca8] text-center py-8 col-span-full'>No dishes found</p>
                )}
            </div>
        </section>
    )
}

export default Menu