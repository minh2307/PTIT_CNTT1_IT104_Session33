import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { ProductShopping } from "../types/shoppingCart.type";

interface CartState {
  cart: ProductShopping[];
}

const initialState: CartState = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<ProductShopping>) => {
      console.log("add");

      const item = action.payload;
      const exist = state.cart.find((p) => p.id === item.id);

      if (exist) {
        // nếu sp đã có thì tăng số lượng lên 1
        if (exist.quantity < exist.stock) {
          exist.quantity += 1;
        }
      } else {
        // thêm mới với quantity = 1
        state.cart.push({ ...item, quantity: 1 });
      }
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const { id, quantity } = action.payload;
      const product = state.cart.find((p) => p.id === id);
      if (product && quantity >= 1 && quantity <= product.stock) {
        product.quantity = quantity;
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter((p) => p.id !== action.payload);
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
