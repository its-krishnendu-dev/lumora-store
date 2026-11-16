import { useState } from "react";
import ProductCard from "../components/products/ProductCard";
import products from "../utils/products";
import { Search } from "lucide-react";
import CustomDropdown from "../components/common/CustomDropdown";
import { useDispatch, useSelector } from "react-redux";
import {
  addToWishlist,
  removeFromWishlist,
} from "../features/wishlist/wishlistSlice";
import { addToCart } from "../features/cart/cartSlice";
import CartDrawer from "../components/cart/CartDrawer";
import ProductQuickView from "../components/products/ProductQuickView";

const Products = () => {
  const [search, setSearch] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCartProduct, setSelectedCartProduct] = useState(null);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [selectedProduct, setSelectedProduct] = useState(null);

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

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "low-high") return a.price - b.price;
      if (sort === "high-low") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    setSelectedCartProduct(product);
    setIsCartOpen(true);
  };

  return (
    <section className="min-h-screen bg-white px-6 py-16 dark:bg-neutral-950 md:px-12 lg:px-20">
      {/* Page Heading */}
      <div className="mb-12 text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-purple-500">
          Discover Our Collection
        </p>

        <h1 className="text-4xl font-semibold text-gray-900 dark:text-white md:text-5xl">
          All Products
        </h1>

        <p className="mt-4 text-gray-500 dark:text-gray-400">
          Explore our carefully curated collection.
        </p>
      </div>

      {/* Search, Category and Sorting */}
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="relative w-full md:max-w-sm">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-gray-200 bg-white py-3 pl-12 pr-4 text-sm outline-none focus:border-purple-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
          />
        </div>

        {/* Category Filter */}
        <CustomDropdown
          value={category}
          onChange={setCategory}
          options={categories.map((item) => ({
            label: item,
            value: item,
          }))}
        />

        {/* Sorting */}
        <CustomDropdown
          value={sort}
          onChange={setSort}
          options={[
            { label: "Default Sorting", value: "default" },
            { label: "Price: Low to High", value: "low-high" },
            { label: "Price: High to Low", value: "high-low" },
            { label: "Top Rated", value: "rating" },
          ]}
        />
      </div>

      {/* Product Count */}
      <div className="mb-8 flex items-center justify-between">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredProducts.length} products
        </p>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={() => setSelectedProduct(product)}
              onToggleWishlist={handleToggleWishlist}
              isWishlisted={wishlistItems.some(
                (item) => item.id === product.id,
              )}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            No Products Found
          </h2>

          <p className="mt-3 text-gray-500 dark:text-gray-400">
            Try another search or category.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setCategory("All");
              setSort("default");
            }}
            className="mt-6 rounded-full bg-black px-6 py-3 text-white dark:bg-white dark:text-black"
          >
            Clear Filters
          </button>
        </div>
      )}
      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        product={selectedCartProduct}
      />
      <ProductQuickView
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product) => {
          handleAddToCart(product);
          setSelectedProduct(null);
        }}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={wishlistItems.some(
          (item) => item.id === selectedProduct?.id,
        )}
      />
    </section>
  );
};

export default Products;
