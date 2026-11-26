import { Heart, ShoppingBag, Star } from "lucide-react";
import formatPrice from "../../utils/formatPrice";
import toast from "react-hot-toast";

const ProductCard = ({
  product,
  onClick,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false,
}) => {
  const handleAddToCart = () => {
    onAddToCart?.(product);
    toast.success("Product added to cart!");
  };

  const handleToggleWishlist = () => {
    onToggleWishlist?.(product);

    if (isWishlisted) {
      toast.success("Removed from wishlist!");
    } else {
      toast.success("Added to wishlist!");
    }
  };

  return (
    <div className="group overflow-hidden rounded-2xl bg-white dark:bg-neutral-900">
      <div className="relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-neutral-800">
        <button
          type="button"
          onClick={onClick}
          className="block w-full text-left"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-72 w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </button>

        {product.label && (
          <span className="absolute left-4 top-4 rounded-full bg-black px-3 py-1 text-xs text-white">
            {product.label}
          </span>
        )}

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label="Toggle wishlist"
          className="absolute right-4 top-4 rounded-full bg-white p-2 shadow-md transition hover:scale-110"
        >
          <Heart
            size={19}
            className={
              isWishlisted ? "fill-red-500 text-red-500" : "text-gray-700"
            }
          />
        </button>
      </div>

      <div className="space-y-3 px-2 py-4">
        <p className="text-xs uppercase tracking-widest text-gray-500">
          {product.category}
        </p>

        <button
          type="button"
          onClick={onClick}
          className="text-left font-semibold text-gray-900 hover:text-purple-600 dark:text-white"
        >
          {product.name}
        </button>

        <div className="flex items-center gap-1">
          <Star size={15} className="fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-gray-600 dark:text-gray-300">
            {product.rating}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-semibold text-gray-900 dark:text-white">
            {formatPrice(product.price)}
          </span>

          {product.originalPrice > product.price && (
            <s className="text-sm text-gray-400">
              {formatPrice(product.originalPrice)}
            </s>
          )}
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-black px-4 py-3 text-sm font-medium text-white transition hover:bg-purple-700 dark:bg-white dark:text-black"
        >
          <ShoppingBag size={17} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
