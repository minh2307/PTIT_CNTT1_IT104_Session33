import React from "react";
import { IteamProduct } from "./IteamProduct";
import { useAppSelector } from "../../hooks/index.hook";

export const ListProducts = () => {
  const { shoppingCart } = useAppSelector((store) => store);
  return (
    <div>
      <div className="border-blue-400 border-1 w-[100%]">
        <div className="w-[100%] bg-blue-500 p-2 text-amber-50">
          <h3>List Products</h3>
        </div>
        <div className="p-2">
          {shoppingCart.map((e) => (
            <div className="mb-2">
              <IteamProduct data={e}></IteamProduct>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
