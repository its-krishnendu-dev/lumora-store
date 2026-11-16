import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import ProductQuickView from "../components/products/ProductQuickView";
import CartDrawer from "../components/cart/CartDrawer";

import { addToCart } from "../features/cart/cartSlice";
import {
  addToWishlist,
  removeFromWishlist,
} from "../features/wishlist/wishlistSlice";

import formatPrice from "../utils/formatPrice";

const categories = [
  {
    name: "Fashion",
    number: "01",
    image: "photo-1483985988355-763728e1935b",
  },
  {
    name: "Accessories",
    number: "02",
    image: "photo-1523275335684-37898b6baf30",
  },
  {
    name: "Lifestyle",
    number: "03",
    image: "photo-1494438639946-1ebd1d20bf85",
  },
  {
    name: "Footwear",
    number: "04",
    image: "photo-1542291026-7eec264c27ff",
  },
];

const products = [
  {
    id: "featured-1",
    name: "Essential Everyday Bag",
    category: "Accessories",
    price: 2499,
    rating: 4.8,
    image: "photo-1548036328-c9fa89d128fa",
    label: "BESTSELLER",
  },
  {
    id: "featured-2",
    name: "Minimal Classic Watch",
    category: "Lifestyle",
    price: 3299,
    rating: 4.9,
    image: "photo-1524592094714-0f0654e20314",
    label: "POPULAR",
  },
  {
    id: "featured-3",
    name: "Modern Street Sneakers",
    category: "Footwear",
    price: 2199,
    rating: 4.7,
    image: "photo-1542291026-7eec264c27ff",
    label: "NEW",
  },
  {
    id: "featured-4",
    name: "Premium Sunglasses",
    category: "Accessories",
    price: 1499,
    rating: 4.8,
    image: "photo-1511499767150-a48a237f0083",
    label: "TRENDING",
  },
];

function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCartProduct, setSelectedCartProduct] = useState(null);

  const dispatch = useDispatch();

  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);

  const handleToggleWishlist = (product) => {
    const isAlreadyWishlisted = wishlistItems.some(
      (item) => item.id === product.id,
    );

    if (isAlreadyWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    setSelectedCartProduct(product);
    setIsCartOpen(true);
    setSelectedProduct(null);
  };

  const openProductQuickView = (product) => {
    setSelectedProduct({
      ...product,
      image: `https://images.unsplash.com/${product.image}?w=1000&auto=format&fit=crop&q=85`,
    });
  };

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-[#eae7e0] dark:bg-[#242321]">
        <div className="grid min-h-130 items-center md:grid-cols-2">
          <div className="relative z-10 px-8 py-16 sm:px-14 lg:px-20">
            <span className="text-xs font-semibold tracking-[0.3em] text-neutral-500 dark:text-neutral-400">
              THE NEW COLLECTION · 2026
            </span>

            <h1 className="mt-6 max-w-xl text-5xl font-semibold leading-[1.1] tracking-tight text-neutral-900 dark:text-white sm:text-6xl lg:text-7xl">
              Discover Your
              <span className="block font-light italic">Own Style.</span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-neutral-600 dark:text-neutral-300 sm:text-base">
              Thoughtfully selected essentials that bring together timeless
              design, quality and everyday comfort.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-3 bg-neutral-900 px-7 py-4 text-sm font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
              >
                Explore Collection
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/products"
                className="inline-flex items-center gap-2 border border-neutral-500/40 px-7 py-4 text-sm font-medium text-neutral-900 transition hover:bg-white/50 dark:text-white dark:hover:bg-white/10"
              >
                Shop Now
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="mt-12 flex gap-8">
              <div>
                <p className="text-2xl font-semibold text-neutral-900 dark:text-white">
                  500+
                </p>
                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                  Products
                </p>
              </div>

              <div>
                <p className="text-2xl font-semibold text-neutral-900 dark:text-white">
                  4.9/5
                </p>
                <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                  Customer rating
                </p>
              </div>
            </div>
          </div>

          <div className="relative min-h-90 md:min-h-130">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1100&auto=format&fit=crop&q=85"
              alt="Premium fashion collection"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/5" />

            <div className="absolute bottom-7 right-7 bg-white/90 px-5 py-4 backdrop-blur dark:bg-black/70">
              <p className="text-xs tracking-widest text-neutral-500 dark:text-neutral-300">
                CURATED FOR YOU
              </p>

              <p className="mt-1 text-lg font-medium text-neutral-900 dark:text-white">
                Timeless Essentials
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
              EXPLORE OUR WORLD
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              Shop by Category
            </h2>
          </div>

          <Link
            to="/products"
            className="hidden items-center gap-2 text-sm font-medium text-neutral-700 hover:text-amber-600 dark:text-neutral-300 sm:flex"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              to="/products"
              key={category.number}
              className="group relative overflow-hidden bg-neutral-100 dark:bg-[#222222]"
            >
              <div className="aspect-4/5 overflow-hidden">
                <img
                  src={`https://images.unsplash.com/${category.image}?w=600&auto=format&fit=crop&q=80`}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>

              <div className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-xs text-white/70">{category.number}</p>

                  <h3 className="mt-1 text-xl font-medium text-white">
                    {category.name}
                  </h3>
                </div>

                <ArrowUpRight className="text-white transition group-hover:-translate-y-1 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
              HANDPICKED FOR YOU
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
              Featured Products
            </h2>
          </div>

          <Link
            to="/products"
            className="hidden items-center gap-2 text-sm font-medium text-neutral-700 hover:text-amber-600 dark:text-neutral-300 sm:flex"
          >
            Explore all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Product Image */}
              <button
                type="button"
                onClick={() => openProductQuickView(product)}
                className="block w-full text-left"
              >
                <div className="relative aspect-4/5 overflow-hidden bg-neutral-100 dark:bg-[#222222]">
                  <img
                    src={`https://images.unsplash.com/${product.image}?w=600&auto=format&fit=crop&q=80`}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-3 top-3 bg-white px-3 py-2 text-[9px] font-semibold tracking-widest text-neutral-900 dark:bg-black dark:text-white">
                    {product.label}
                  </span>
                </div>
              </button>

              {/* Product Details */}
              <div className="mt-4">
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  {product.category}
                </p>

                <button
                  type="button"
                  onClick={() => openProductQuickView(product)}
                  className="mt-1 text-left text-sm font-medium text-neutral-900 transition hover:text-purple-600 dark:text-white sm:text-base"
                >
                  {product.name}
                </button>

                <div className="mt-2 flex items-center justify-between">
                  <p className="font-semibold text-neutral-900 dark:text-white">
                    {formatPrice(product.price)}
                  </p>

                  <span className="flex items-center gap-1 text-xs text-neutral-500 dark:text-neutral-400">
                    <Star size={13} className="fill-amber-500 text-amber-500" />
                    {product.rating}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="grid overflow-hidden bg-[#eae7e0] dark:bg-[#242321] md:grid-cols-2">
        <div className="flex flex-col justify-center px-8 py-14 sm:px-14 lg:px-20">
          <p className="text-xs font-semibold tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
            SPECIAL COLLECTION
          </p>

          <h2 className="mt-5 text-4xl font-semibold leading-tight text-neutral-900 dark:text-white sm:text-5xl">
            Less, but
            <span className="block font-light italic">better.</span>
          </h2>

          <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-600 dark:text-neutral-300">
            Discover carefully selected pieces designed to make everyday living
            more beautiful.
          </p>

          <Link
            to="/products"
            className="mt-8 inline-flex w-fit items-center gap-3 bg-neutral-900 px-7 py-4 text-sm font-medium text-white dark:bg-white dark:text-neutral-900"
          >
            Discover More <ArrowRight size={17} />
          </Link>
        </div>

        <div className="min-h-75">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1000&auto=format&fit=crop&q=85"
            alt="Curated premium collection"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-2xl py-8 text-center">
        <p className="text-xs font-semibold tracking-[0.25em] text-neutral-500 dark:text-neutral-400">
          STAY CONNECTED
        </p>

        <h2 className="mt-4 text-3xl font-semibold text-neutral-900 dark:text-white sm:text-4xl">
          A little inspiration, delivered.
        </h2>

        <p className="mt-4 text-sm leading-7 text-neutral-500 dark:text-neutral-400">
          Discover new arrivals, exclusive collections and thoughtful selections
          from LUMORA.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you for joining LUMORA!");
          }}
          className="mx-auto mt-8 flex max-w-lg border-b border-neutral-400 dark:border-neutral-600"
        >
          <input
            type="email"
            required
            placeholder="Enter your email address"
            className="min-w-0 flex-1 bg-transparent px-3 py-4 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-white"
          />

          <button
            type="submit"
            className="flex items-center gap-2 px-4 text-sm font-semibold text-neutral-900 hover:text-amber-600 dark:text-white"
          >
            Subscribe <ArrowRight size={16} />
          </button>
        </form>
      </section>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        product={selectedCartProduct}
      />

      {/* Product Quick View */}
      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={wishlistItems.some(
          (item) => item.id === selectedProduct?.id,
        )}
      />
    </div>
  );
}

export default Home;
