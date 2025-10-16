import React, { useEffect, useState } from "react";
import "../styles/UpdateProduct.css";

function UpdateProduct() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:4000/allproducts");
      const data = await res.json();
      setProducts(data || []); // ✅ correct
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Select product
  const handleSelect = (id) => {
    const product = products.find((p) => p._id === id);
    setSelected(product);
  };

  // Handle field change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelected({ ...selected, [name]: value });
  };

  // Update product
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:4000/updateproduct/${selected._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selected),
      });

      const data = await res.json();
      if (data.success) {
        setMessage("✅ Product updated successfully!");
        fetchProducts();
      } else {
        setMessage("❌ Failed to update product");
      }
    } catch (err) {
      setMessage("⚠️ Error: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div className="update-product-page">
      <h2>Update Product</h2>
      {message && <p className="status-msg">{message}</p>}

      <div className="select-container">
        <label>Select Product:</label>
        <select onChange={(e) => handleSelect(e.target.value)} defaultValue="">
          <option value="" disabled>
            -- Select Product --
          </option>
          {products.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {selected && (
        <form className="update-form" onSubmit={handleUpdate}>
          <input
            type="text"
            name="name"
            value={selected.name}
            onChange={handleChange}
            placeholder="Product Name"
            required
          />
          <input
            type="text"
            name="category"
            value={selected.category}
            onChange={handleChange}
            placeholder="Category"
            required
          />
          <input
            type="number"
            name="old_price"
            value={selected.old_price}
            onChange={handleChange}
            placeholder="Old Price"
            required
          />
          <input
            type="number"
            name="new_price"
            value={selected.new_price}
            onChange={handleChange}
            placeholder="New Price"
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? "Updating..." : "Update Product"}
          </button>
        </form>
      )}
    </div>
  );
}

export default UpdateProduct;
