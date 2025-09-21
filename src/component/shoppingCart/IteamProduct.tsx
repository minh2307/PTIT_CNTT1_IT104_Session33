import React from "react";
import type { ProductShopping } from "../../types/shoppingCart.type";
import { useAppDispatch } from "../../hooks/index.hook";
import { addToCart } from "../../store/cartSlice";
interface IteamProductProps {
  data: ProductShopping;
}

export const IteamProduct = ({ data }: IteamProductProps) => {
  const dispatch = useAppDispatch();

  const handleAdd = () => {
    console.log(1);

    const payload = { id: data.id };
    console.log("Payload:", payload, typeof payload.id);
    dispatch(addToCart({ ...data, quantity: 1 }));
  };

  return (
    <div className="w-[100%] flex justify-between">
      <div className="w-[30%]">
        <img src={data.img} alt={data.name} />
      </div>
      <div className="w-[50%]">
        <h3 className="text-xl">{data.name}</h3>
        <p>{data.description}</p>
      </div>
      <div className="w-[10%] flex flex-col gap-[50%]">
        <input
          type="number"
          min={1}
          value={1}
          className="w-[100%] mt-4 text-center border-1"
          readOnly
        />
        <button onClick={handleAdd} className="bg-[#ff6633] text-white">
          {data.price} USD
        </button>
      </div>
    </div>
  );
};
