import React from "react";
import type { ProductProps } from "../interfaces/productData.interface";
// import { productData } from "../data";

export default function Product({ product }: ProductProps) {
  //   const product = productData[0];
  return (
    <li className="product">
      <img src={product.photoName} alt="нет данных" />
      <div className="">
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <span>{product.price} $</span>
      </div>
    </li>
  );
}
