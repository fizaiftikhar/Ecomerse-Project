import { useState } from "react";
import "./AddProduct.css";

function AddProduct({ addProduct }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.description ||
      !formData.price ||
      !formData.image
    ) {
      alert("Please fill all fields.");
      return;
    }

    addProduct(formData);

    setFormData({
      name: "",
      description: "",
      price: "",
      image: "",
    });
  };

  return (
    <section className="add-product-page">
      <div className="product-form-card">
        <div className="form-title">
          <h1>Add New Product</h1>
          <p>Add a new product to your online store.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description"
            ></textarea>
          </div>

          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
            />
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Paste image URL"
            />
          </div>

          <button className="add-product-btn">
            Add Product
          </button>
        </form>
      </div>
    </section>
  );
}

export default AddProduct;