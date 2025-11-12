import React from "react";

export const ProductCard = ({ product, onDelete }) => {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 w-full border hover:shadow-lg transition duration-200">
      <h2 className="text-lg font-semibold mb-1">{product.name}</h2>
      <p className="text-gray-600">Qty: {product.quantity}</p>
      <p className="text-gray-600 mb-3">Price: ${product.price}</p>
      {product.image && (
        <img
          src={product.image}
          alt="product"
          className="h-32 w-full object-cover rounded-md mb-3"
        />
      )}

      <div className="flex justify-between mt-3">
        <a
          className="px-3 py-1 bg-blue-300 text-white rounded-lg hover:bg-blue-400"
          href={`/edit/${product._id}`}
        >
          Edit
        </a>
        <button
          className="px-3 py-1 bg-red-300 text-white rounded-lg hover:bg-red-400"
          onClick={() => onDelete(product._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

