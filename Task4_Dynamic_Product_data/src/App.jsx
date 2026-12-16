import React from "react";
import NavBar from "./components/NavBar";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div>
      <NavBar />
      <div className="container-fluid mt-3">
        <div className="row">
          <ProductCard title="Mobile" price={100} inStock={true} />
          <ProductCard title="Laptop" price={2000} inStock={false} />
          <ProductCard title="MacBook" price={500} inStock={true} />
        </div>
      </div>
    </div>
  );
}

export default App;
