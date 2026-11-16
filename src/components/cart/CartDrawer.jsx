
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { X, ShoppingBag, ArrowRight } from "lucide-react";

function CartDrawer({ isOpen, onClose, product }) {
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const cartItem = cartItems.find(
    (item) => item.id === product?.id
  );

  const quantity = cartItem?.quantity || 1;
  const productName = product?.name || product?.title;
  const productImage = product?.image || product?.thumbnail;
  const productPrice = Number(product?.price || 0);

  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Background Overlay */}
      <button
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-black/50 backdrop-blur-sm"
        aria-label="Close cart drawer"
      />

      {/* Drawer */}
      <div className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 dark:bg-gray-950">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5 dark:border-gray-800">
          <div>
            <h2 className="text-xl font-semibold">
              Your Cart
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Added to your shopping bag
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-2 transition hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X size={21} />
          </button>
        </div>

        {/* Success Message */}
        <div className="border-b border-gray-200 bg-purple-50 px-6 py-3 text-sm font-medium text-purple-700 dark:border-gray-800 dark:bg-purple-950/40 dark:text-purple-300">
          ✓ Product successfully added to your cart!
        </div>

        {/* Product Details */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="flex gap-4">
            <img
              src={productImage}
              alt={productName}
              className="h-28 w-24 rounded-lg object-cover"
            />

            <div className="flex flex-1 flex-col justify-between">
              <div>
                <h3 className="font-semibold">
                  {productName}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Quantity: {quantity}
                </p>
              </div>

              <p className="font-semibold">
                ₹{productPrice.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6 dark:border-gray-800">
          <div className="mb-5 flex justify-between">
            <span className="text-gray-500">
              Subtotal
            </span>

            <span className="font-semibold">
              ₹{(productPrice * quantity).toLocaleString("en-IN")}
            </span>
          </div>

          <Link
            to="/cart"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-black px-5 py-3 font-medium text-white transition hover:bg-purple-700 dark:bg-white dark:text-black"
          >
            View Cart
            <ArrowRight size={18} />
          </Link>

          <button
            onClick={onClose}
            className="mt-3 w-full rounded-full border border-gray-300 px-5 py-3 text-sm font-medium transition hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartDrawer;
