import type { ProductShopping } from "../types/shoppingCart.type";

export const product: ProductShopping[] = [
  {
    id: 1,
    name: "Pizza",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae totam vel earum molestiae minima atque vitae aperiam pariatur sapiente at dolorum animi excepturi quam, ea qui asperiores culpa cupiditate non.",
    price: 30,
    stock: 100,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO6e1ZwLicrrVpazrUxoDNfV4PBqt-h1aZAhMf5n4LNpvtG1ySo28GlmimxiWQfZVfkv0w4zZvCJbA9XaMSkhoHGR6T1THr3ZJEVlm-o61hw",
  },
  {
    id: 2,
    name: "Hamburger",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae totam vel earum molestiae minima atque vitae aperiam pariatur sapiente at dolorum animi excepturi quam, ea qui asperiores culpa cupiditate non.",
    price: 15,
    stock: 100,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCec6G-4XfHWqa_AdYSwcjyaUVjxiyBjC-ZQ&s",
  },
  {
    id: 3,
    name: "Bread",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae totam vel earum molestiae minima atque vitae aperiam pariatur sapiente at dolorum animi excepturi quam, ea qui asperiores culpa cupiditate non.",
    price: 20,
    stock: 100,
    img: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcT8IgIKjCXOKaLHNYKonZttv8BzFcTMbaPybbEHQhmWaWvNeL7jR2T7O3Zhdzq3Hff2dCdwZujofw3m6loLJwCuVFNU5dHLTn-HP_CpT5TsHQ",
  },
  {
    id: 4,
    name: "Cake",
    description:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae totam vel earum molestiae minima atque vitae aperiam pariatur sapiente at dolorum animi excepturi quam, ea qui asperiores culpa cupiditate non.",
    price: 10,
    stock: 100,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI9zPth8nM0qEiEGjtFaZadVmjJLqhaT5WRg&s",
  },
];

interface ActionType {
  type: "";
  payload: ProductShopping;
}

const shoppingCartReducer = (state = product, action: ActionType) => {
  return state;
};

export default shoppingCartReducer;
