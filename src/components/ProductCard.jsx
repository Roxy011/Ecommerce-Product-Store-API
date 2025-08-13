import React from 'react'

const ProductCard = ({ product }) => {
  return (
    <div className='bg-[#262828] rounded-lg shadow p-0 flex flex-col border-2 border-[#262828] hover:border-[#03b8c5] hover:-translate-y-2 hover:scale-100 cursor-pointer 
  transition duration-300 ease-in-out'>
      <img src={product.image} alt={product.title} className="h-60 object-contain mb-4 bg-white rounded-t-lg p-3" />
      <div className='p-3 bg-[#262828] text-white rounded-lg'>
        <h4 className='text-zinc-400 mb-3'>{product.category}</h4>
        <h2 className="font-semibold mb-5">{product.title}</h2>
        <p className="mt-auto text-lg font-bold text-[#03b8c5]">${product.price.toFixed(2)}</p>
      </div>
    </div>
  )
}

export default ProductCard
