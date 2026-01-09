import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useProductStore } from "../store/useProductStore";
import { useCartStore } from "../store/useCartStore";
import { Loader2, ShoppingCart } from "lucide-react";
import { useUserStore } from "../store/useUserStore";
const ProductPage = () => {
  const { id } = useParams();
  const { currentProduct, getProductById, loading } = useProductStore();
  const { addToCart } = useCartStore();
  const { user } = useUserStore();

  useEffect(() => {
    getProductById(id);
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (!currentProduct) return <div>Product not found</div>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-4xl w-full rounded-2xl grid grid-cols-1 md:grid-cols-2 gap-6 p-6">

        {/* Image Section */}
        <div className="flex items-center justify-center">
          <img
            src={currentProduct.image}
            alt={currentProduct.name}
            className="w-full max-h-[360px] object-contain rounded-xl bg-gray-100 p-4"
          />
        </div>

        {/* Details Section */}
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold text-gray-900">
            {currentProduct.name}
          </h1>

          <p className="text-gray-600 leading-relaxed">
            {currentProduct.description}
          </p>

          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold text-sky-600">
              ${currentProduct.price}
            </span>
            <span className="text-sm text-gray-500">
              In stock: {currentProduct.stock}
            </span>
          </div>

          {/* Action Button */}
          {user?.role !== "seller" && (
            <button
              onClick={() => addToCart(currentProduct)}
              className="mt-4 w-full flex items-center justify-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 rounded-xl transition active:scale-[0.98]"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
          )}

          {/* Extra Info */}
          <div className="text-xs text-gray-400 pt-2 border-t">
            Category: <span className="capitalize">{currentProduct.category}</span>
          </div>
        </div>
      </div>
    </div>

  );
};

export default ProductPage;
