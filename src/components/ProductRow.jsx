import React from "react";
import "../styles/ProductRow.css";

const ProductRow = ({ product }) => {
  return (
    <tr>
      <td><img src={product.image} alt={product.name} className="product-img" /></td>
      <td>{product.name}</td>
      <td>{product.category}</td>
      <td>${product.new_price}</td>
      <td>${product.old_price}</td>
    </tr>
  );
};

export default ProductRow;
