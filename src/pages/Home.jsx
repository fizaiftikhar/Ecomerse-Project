import ProductCard from "../components/ProductCard";
import "./Home.css";

function Home({ products, addToCart }) {
  return (
    <section className="home">
      <div className="hero">
        <div>
          <p className="hero-small">WELCOME TO Abaya's Colection</p>

          <h1>
            Any Abaya you need ,
            <br />
            All In One Place.
          </h1>

          <p>
            Discover amazing Abaya's at affordable prices.
          </p>

          <button className="shop-btn">
            Start Shopping
          </button>
        </div>
      </div>

      <div className="products-section">
        <div className="section-heading">
          <p>OUR BEST COLLECTION OF ABAYA'S</p>
          <h2>Featured Abaya's</h2>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Home;