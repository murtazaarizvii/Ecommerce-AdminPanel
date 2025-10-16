import React, { useState } from "react";
import "../styles/AddProduct.css";

function AddProduct() {
  const [productData, setProductData] = useState({
    name: "",
    category: "",
    old_price: "",
    new_price: "",
    image: null,
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setProductData({ ...productData, image: files[0] });
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setProductData({ ...productData, [name]: value });
    }
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // 1️⃣ Upload Image First
      const imgData = new FormData();
      imgData.append("product", productData.image);

      const uploadRes = await fetch("http://localhost:4000/upload", {
        method: "POST",
        body: imgData,
      });
      const imgResult = await uploadRes.json();

      // 2️⃣ Add Product with image URL
      const newProduct = {
        name: productData.name,
        category: productData.category,
        old_price: Number(productData.old_price),
        new_price: Number(productData.new_price),
        image: imgResult.image_url,
      };

      const res = await fetch("http://localhost:4000/addproduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      const data = await res.json();
      if (data.success) {
        setMessage("✅ Product added successfully!");
        setProductData({
          name: "",
          category: "",
          old_price: "",
          new_price: "",
          image: null,
        });
        setPreview(null);
      } else {
        setMessage("❌ Failed to add product");
      }
    } catch (err) {
      setMessage("⚠️ Error: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div className="add-product-page">
      <h2>Add New Product</h2>
      <form className="add-product-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name</label>
          <input
            type="text"
            name="name"
            value={productData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            value={productData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="kids">Kids</option>
           
          </select>
        </div>

        <div className="price-fields">
          <div className="form-group">
            <label>Old Price</label>
            <input
              type="number"
              name="old_price"
              value={productData.old_price}
              onChange={handleChange}
              placeholder="Old Price"
              required
            />
          </div>

          <div className="form-group">
            <label>New Price</label>
            <input
              type="number"
              name="new_price"
              value={productData.new_price}
              onChange={handleChange}
              placeholder="New Price"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Product Image</label>
          <input type="file" name="image" onChange={handleChange} accept="image/*" required />
        </div>

        {preview && (
          <div className="image-preview">
            <img src={preview} alt="Preview" />
          </div>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Product"}
        </button>
      </form>

      {message && <p className="status-msg">{message}</p>}
    </div>
  );
}

export default AddProduct;
