import React, { useEffect, useState } from "react";
import "../styles/DeleteProduct.css";

function DeleteProduct() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:4000/allproducts");
      const data = await res.json();
      setProducts(data || []); // ✅ fixed line
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  };

  // Delete a product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const res = await fetch(`http://localhost:4000/deleteproduct/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (data.success) {
        setMessage("✅ Product deleted successfully!");
        fetchProducts(); // refresh list
      } else {
        setMessage("❌ Failed to delete product");
      }
    } catch (err) {
      setMessage("⚠️ Error: " + err.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="delete-product-page">
      <h2>Delete Products</h2>
      {message && <p className="status-msg">{message}</p>}

      <table className="product-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Old Price</th>
            <th>New Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>
                <img src={p.image} alt={p.name} className="table-img" />
              </td>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>{p.old_price}</td>
              <td>{p.new_price}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(p._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DeleteProduct;
