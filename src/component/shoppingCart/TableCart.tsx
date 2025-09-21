import React from "react";
import { Input, Space, Table, Tag, message } from "antd";
import { FooterCart } from "./FooterCart";
import { useAppSelector, useAppDispatch } from "../../hooks/index.hook";
import type { ProductShopping } from "../../types/shoppingCart.type";
import { removeFromCart, updateQuantity } from "../../store/cartSlice";

const { Column } = Table;

const TableCart = () => {
  const { cart } = useAppSelector((store) => store);
  const dispatch = useAppDispatch();

  const handleQuantityChange = (value: string, record: ProductShopping) => {
    const num = Number(value);

    if (isNaN(num) || num < 1) return;

    if (num > record.stock) {
      console.log("Số lượng sản phẩm vượt quá số lượng trong kho");
      return;
    }

    const payload = { id: record.id, quantity: num };
    console.log(
      "Payload:",
      payload,
      typeof payload.id,
      typeof payload.quantity
    );
    dispatch(updateQuantity(payload));

    // dispatch(updateQuantity({ id: record.id, quantity: num }));
  };

  return (
    <Table<ProductShopping>
      dataSource={cart}
      rowKey="id"
      footer={() => cart.length > 0 && <FooterCart data={cart} />}
      locale={{ emptyText: "Empty product in your cart" }}
    >
      <Column title="STT" render={(_, __, index) => index + 1} />
      <Column title="Name" dataIndex="name" />
      <Column title="Price" dataIndex="price" />
      <Column
        title="Quantity"
        dataIndex="quantity"
        render={(value, record: ProductShopping) => (
          <Input
            type="number"
            min={1}
            value={value}
            onChange={(e) => handleQuantityChange(e.target.value, record)}
          />
        )}
      />
      <Column
        title="Action"
        render={(_, record: ProductShopping) => (
          <Space size="middle">
            <Tag
              color="red"
              onClick={() => dispatch(removeFromCart(record.id))}
            >
              Delete
            </Tag>
          </Space>
        )}
      />
    </Table>
  );
};

export default TableCart;
