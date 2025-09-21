import React from "react";
import type { ProductShopping } from "../../types/shoppingCart.type";

export const FooterCart = ({ data }: ProductShopping[]) => {
  return (
    <div>
      <div>
        there are <b>2</b> items in your shopping cart.
      </div>
      <div className="text-red-600 font-bold">30 USD</div>
    </div>
  );
};
