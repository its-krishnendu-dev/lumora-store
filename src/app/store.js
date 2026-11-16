
import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer from "../features/wishlist/wishlistSlice";
import cartReducer from "../features/cart/cartSlice";

// Load saved data from LocalStorage
const loadState = () => {
  try {
    const savedState = localStorage.getItem("lumoraState");
    return savedState ? JSON.parse(savedState) : undefined;
  } catch (error) {
    console.error("Error loading LocalStorage:", error);
    return undefined;
  }
};

// Create Redux Store
export const store = configureStore({
  reducer: {
    wishlist: wishlistReducer,
    cart: cartReducer,
  },
  preloadedState: loadState(),
});

// Save Redux state whenever it changes
store.subscribe(() => {
  try {
    const { wishlist, cart } = store.getState();

    localStorage.setItem(
      "lumoraState",
      JSON.stringify({ wishlist, cart })
    );
  } catch (error) {
    console.error("Error saving LocalStorage:", error);
  }
});
