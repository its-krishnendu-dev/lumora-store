
import { Heart, ShoppingBag, Star, X } from "lucide-react";
import formatPrice from "../../utils/formatPrice";

const ProductQuickView = ({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-neutral-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 text-gray-700 shadow-md transition hover:bg-gray-100 dark:bg-neutral-800 dark:text-white"
        >
          <X size={22} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-gray-100 dark:bg-neutral-800">
            <img
              src={product.image}
              alt={product.name}
              className="h-full min-h-87.5 max-h-137.5 w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-6 md:p-10">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-purple-600">
              {product.category}
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white md:text-3xl">
              {product.name}
            </h2>

            <div className="mt-4 flex items-center gap-2">
              <Star
                size={18}
                className="fill-yellow-400 text-yellow-400"
              />
              <span className="text-sm text-gray-600 dark:text-gray-300">
                {product.rating} / 5
              </span>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <span className="text-2xl font-semibold text-gray-900 dark:text-white">
                {formatPrice(product.price)}
              </span>

              {product.originalPrice > product.price && (
                <s className="text-lg text-gray-400">
                  {formatPrice(product.originalPrice)}
                </s>
              )}
            </div>

            {product.label && (
              <span className="mt-4 w-fit rounded-full bg-purple-100 px-4 py-1 text-xs font-medium text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                {product.label}
              </span>
            )}

            <p className="mt-6 text-sm leading-7 text-gray-500 dark:text-gray-400">
              Discover the perfect addition to your collection with this
              carefully selected LUMORA product.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <button
                onClick={() => onAddToCart(product)}
                className="flex items-center justify-center gap-2 rounded-full bg-black px-6 py-4 text-sm font-medium text-white transition hover:bg-purple-700 dark:bg-white dark:text-black"
              >
                <ShoppingBag size={18} />
                Add to Cart
              </button>

              <button
                onClick={() => onToggleWishlist(product)}
                className="flex items-center justify-center gap-2 rounded-full border border-gray-300 px-6 py-4 text-sm font-medium text-gray-800 transition hover:border-purple-500 hover:text-purple-600 dark:border-neutral-700 dark:text-white"
              >
                <Heart
                  size={18}
                  className={isWishlisted ? "fill-red-500 text-red-500" : ""}
                />
                {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductQuickView;
