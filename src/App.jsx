import { useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Auth from "./pages/Auth";
import AddProduct from "./pages/AddProduct";
import Cart from "./pages/Cart";

import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Two-Piece Abaya Set",
      description: "A versatile two-piece set combining an elegant outer abaya with a matching inner dress..",
      price: 26.99,
      image:
        "https://modesthijab.com/wp-content/uploads/2024/06/ModestHijabCo-2-Piece-Abaya-Dress-03.webp",
    },
    {
      id: 2,
      name: "Zuma Abaya",
      description: "Elegant Black Batwing Design for Modest Fashion | Modest fashion, Abaya, Abaya ....",
      price: 15.99,
      image:
        "https://i.pinimg.com/originals/6c/5d/a5/6c5da58b4333166a45e1bf4c1a60b83c.png",
    },
    {
      id: 3,
      name: "Flowra Black Abaya",
      description: "A timeless black abaya with a simple and elegant design, perfect for everyday wear.",
      price: 29.99,
      image:
        "https://i.pinimg.com/originals/1c/1b/d1/1c1bd1dc57194114da8e3ba6030c2d08.jpg",
    },
    {
      id: 4,
      name: "Butterfly Abaya",
      description: "A loose, flowing butterfly-style abaya designed for comfort and a graceful look.",
      price: 39.99,
      image:
        "https://i.etsystatic.com/53227543/r/il/fe2437/6221554854/il_800x800.6221554854_1h3j.jpg",
    },
  ]);

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existingProduct = cart.find((item) => item.id === product.id);

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage("add-product");
  };

  const addProduct = (newProduct) => {
    setProducts([
      ...products,
      {
        ...newProduct,
        id: Date.now(),
        price: Number(newProduct.price),
      },
    ]);

    alert("Product added successfully!");
    setCurrentPage("home");
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("Order placed successfully! 🎉");
    setCart([]);
    setCurrentPage("home");
  };

  return (
    <div className="app">
      <Header
        setCurrentPage={setCurrentPage}
        cartCount={cart.reduce((total, item) => total + item.quantity, 0)}
      />

      <main>
        {currentPage === "home" && (
          <Home products={products} addToCart={addToCart} />
        )}

        {currentPage === "auth" && (
          <Auth onLogin={handleLogin} />
        )}

        {currentPage === "add-product" && (
          <>
            {isLoggedIn ? (
              <AddProduct addProduct={addProduct} />
            ) : (
              <Auth onLogin={handleLogin} />
            )}
          </>
        )}

        {currentPage === "cart" && (
          <Cart
            cart={cart}
            increaseQuantity={increaseQuantity}
            decreaseQuantity={decreaseQuantity}
            placeOrder={placeOrder}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;