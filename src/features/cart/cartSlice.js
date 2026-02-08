import { createSlice } from '@reduxjs/toolkit';

const CART_KEY = 'cart-items';

const loadInitialCart = () => {
  const savedCart = localStorage.getItem(CART_KEY);
  if (!savedCart) return [];
  try {
    return JSON.parse(savedCart);
  } catch {
    return [];
  }
};

const persistCart = (items) => {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: loadInitialCart(),
  },
  reducers: {
    addToCart: (state, action) => {
      const existing = state.items.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      persistCart(state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      persistCart(state.items);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((cartItem) => cartItem.id === id);
      if (item) {
        item.quantity = Math.max(1, quantity);
      }
      persistCart(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      persistCart(state.items);
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
