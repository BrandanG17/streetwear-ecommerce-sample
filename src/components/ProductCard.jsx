"use client";

export default function ProductCard({ product }) {
  return (
    <div className="bg-white border rounded-lg shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden group">
      {/* Product Image */}
      <div className="relative w-full h-72 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Info */}
      <div className="p-2">
        <h3 className="text-lg font-semibold mb-0.5 text-black">
          {product.name}
        </h3>
        <p className="text-gray-600 text-xs">{product.description}</p>
      </div>

      {/* Hover overlay (optional future modal)
      <div className='absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white font-semibold text-lg'>
        Click to see more
      </div> */}
    </div>
  );
}
