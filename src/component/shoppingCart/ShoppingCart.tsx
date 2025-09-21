import React from "react";
import { useAppSelector } from "../../hooks/index.hook";
import { ListProducts } from "./ListProducts";
import { Cart } from "./Cart";

export const ShoppingCart = () => {
  const { shoppingCart } = useAppSelector((state) => state);
  console.log(shoppingCart);

  return (
    <div className="flex">
      <div className="flex-1">
        <ListProducts></ListProducts>
      </div>
      <div className="flex-1">
        <Cart></Cart>
      </div>
    </div>
  );
};
