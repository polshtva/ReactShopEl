import React from "react";
import Product from "./Product";
import { productData } from "../data";

export default function Catalog() {
  const data = productData;
  return (
    <div>
      <div className="catalog">
        {" "}
        {/* Products: */}
        <ul className="products">
          {data.map((el) => (
            <Product product={el} key={el.id} />
          ))}
        </ul>
      </div>
    </div>
  );
}
