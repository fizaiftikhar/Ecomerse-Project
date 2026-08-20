import "./ProductCard.css";

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>

          <button onClick={() => addToCart(product)}>
            + Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;