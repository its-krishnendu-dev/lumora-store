import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ArrowLeft, Heart, ShoppingBag, Star } from "lucide-react";

import products from "../utils/products";
import formatPrice from "../utils/formatPrice";
import { addToCart } from "../features/cart/cartSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../features/wishlist/wishlistSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = products.find((item) => item.id === Number(id));

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const isWishlisted = wishlistItems?.some((item) => item.id === product?.id);

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-semibold">Product Not Found</h2>
        <Link to="/products" className="mt-5 inline-block underline">
          Back to Products
        </Link>
      </div>
    );
  }

  const toggleWishlist = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  return (
    <div className="px-5 py-10 sm:px-10 lg:px-20">
      <Link
        to="/products"
        className="mb-8 inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-black dark:hover:text-white"
      >
        <ArrowLeft size={18} />
        Back to Products
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-900">
          <img
            src={product.image}
            alt={product.name}
            className="h-full max-h-162.5 w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          {product.isNew && (
            <span className="w-fit bg-black px-4 py-2 text-xs tracking-widest text-white dark:bg-white dark:text-black">
              NEW ARRIVAL
            </span>
          )}

          <p className="mt-5 text-sm uppercase tracking-widest text-neutral-500">
            {product.category}
          </p>

          <h1 className="mt-3 text-3xl font-semibold text-neutral-900 dark:text-white sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-5 flex items-center gap-2">
            <Star size={17} className="fill-amber-400 text-amber-400" />
            <span className="text-sm">{product.rating} / 5</span>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <p className="text-2xl font-semibold text-neutral-900 dark:text-white">
              {formatPrice(product.price)}
            </p>

            <p className="text-lg text-neutral-400 line-through">
              {formatPrice(product.originalPrice)}
            </p>
          </div>

          <p className="mt-6 leading-7 text-neutral-600 dark:text-neutral-400">
            Discover timeless style and quality with this carefully selected
            LUMORA collection piece. Designed to bring elegance and comfort to
            your everyday lifestyle.
          </p>

          <button
            onClick={() => dispatch(addToCart(product))}
            className="mt-8 flex items-center justify-center gap-3 rounded-full bg-neutral-900 px-6 py-4 text-white transition hover:bg-neutral-700 dark:bg-white dark:text-black"
          >
            <ShoppingBag size={18} />
            Add to Cart
          </button>

          <button
            onClick={toggleWishlist}
            className="mt-4 flex items-center justify-center gap-3 rounded-full border border-neutral-300 px-6 py-4 text-sm font-medium dark:border-neutral-700"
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
  );
};

export default ProductDetails;
