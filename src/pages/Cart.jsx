import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from "../features/cart/cartSlice";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="min-h-screen px-6 py-10">
      <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-gray-500 text-lg">Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Products */}
          <div className="lg:col-span-2 space-y-5">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row gap-5 rounded-xl border p-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-32 w-32 rounded-lg object-cover"
                />

                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{item.name}</h2>

                  <p className="mt-2 font-medium">₹{item.price}</p>

                  {/* Quantity Controls */}
                  <div className="mt-4 flex items-center gap-4">
                    <button
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      className="rounded border px-3 py-1"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      className="rounded border px-3 py-1"
                    >
                      +
                    </button>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="ml-3 text-red-500"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-xl border p-6">
            <h2 className="mb-5 text-xl font-bold">Order Summary</h2>

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="mt-4 flex justify-between font-bold">
              <span>Total</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <button
              onClick={() => dispatch(clearCart())}
              className="mt-6 w-full rounded-full bg-black px-4 py-3 text-white hover:bg-purple-700"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
