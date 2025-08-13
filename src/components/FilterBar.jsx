import React from 'react'
import '../components/FilterBar.css'

const FilterBar = ({ searchTerm, setSearchTerm, categories, selectedCategory, setCategory, sortOption, setSortOption }) => {
  return (
    <div className='flex flex-col md:flex-row items-center gap-4 mb-4 bg-[#262828] p-4 rounded-lg border-zinc-300'>
      <input
        type="text"
        className="border rounded px-4 py-2 flex-grow bg-[#262828] "
        placeholder="Search products..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      {/* Category Dropdown */}
      <select
        className="border rounded px-4 py-2 bg-[#262828] text-white"
        value={selectedCategory}
        onChange={e => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      {/* Sort Dropdown */}
      <select
        className="border rounded px-4 py-2 bg-[#262828] text-white"
        value={sortOption}
        onChange={e => setSortOption(e.target.value)}
      >
        <option value="">Default</option>
        <option value="asc">Price: Low to High</option>
        <option value="desc">Price: High to Low</option>
      </select>
    </div>
  )
}

export default FilterBar
