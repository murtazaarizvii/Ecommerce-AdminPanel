import React, { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import ProductRow from "../components/ProductRow";
import "../styles/Products.css";

const Products = () => {
  const { products } = useContext(AdminContext);

  return (
    <div className="products-page">
      <h2>All Products</h2>
      <table>
        <thead>
          <tr>
            <th>Image</th><th>Name</th><th>Category</th><th>New Price</th><th>Old Price</th>
          </tr>
        </thead>
        <tbody>
          {products.map((prod) => (
            <ProductRow key={prod.id} product={prod} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;
