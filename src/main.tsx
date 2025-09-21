import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import store from "./store/index.store";
import { ShoppingCart } from "./component/shoppingCart/ShoppingCart";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <ShoppingCart></ShoppingCart>
    </Provider>
  </StrictMode>
);
