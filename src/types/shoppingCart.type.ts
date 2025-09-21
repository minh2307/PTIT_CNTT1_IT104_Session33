export interface Cart {
  id?: number;
  name?: string;
  price?: number;
  quantity?: number;
}

export interface ProductShopping extends Cart {
  img?: string;
  description?: string;
  stock?: number;
}
