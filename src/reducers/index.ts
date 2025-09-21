import { combineReducers } from "@reduxjs/toolkit";
import shoppingCartReducer from "./shoppingCart.reducer";
import cart from "./cart.reducer";

const reducer = combineReducers({
  shoppingCart: shoppingCartReducer,
  cart: cart,
});

export default reducer;
