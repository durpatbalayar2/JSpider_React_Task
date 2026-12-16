import { useState } from "react";
import ProdCard from "./ProdCard";

function Product() {
  const products = [
    { id: 1, name: "iPhone 15", category: "Electronics", price: 60000 },
    { id: 2, name: "T-Shirt", category: "Fashion", price: 800 },
    { id: 3, name: "Laptop", category: "Electronics", price: 75000 },
    { id: 4, name: "Shoes", category: "Fashion", price: 2000 },
    { id: 5, name: "Sofa", category: "Furniture", price: 25000 },
  ];

  const [productData, setProductData] = useState(products);

  const [filterProduct, setFilterProduct] = useState("all");

  let filteredProduct =
    filterProduct === "all"
      ? productData
      : productData.filter(
          (elem) => elem.category.toLowerCase() === filterProduct,
        );

  //console.log(filteredProduct);
  return (
    <div className="p-2">
      <h2>Task 2: Product Category filter</h2>

      <div className="d-flex justify-content-center gap-3">
        <button
          onClick={() => setFilterProduct("all")}
          className="btn btn-dark btn-sm"
        >
          All
        </button>
        <button
          onClick={() => setFilterProduct("electronics")}
          className="btn btn-primary btn-sm"
        >
          Electronic
        </button>
        <button
          onClick={() => setFilterProduct("fashion")}
          className="btn btn-success btn-sm"
        >
          Fashion
        </button>
        <button
          onClick={() => setFilterProduct("furniture")}
          className="btn btn-warning btn-sm"
        >
          Furniture
        </button>
      </div>

      <div className="container-fluid mt-3">
        <div className="row">
          {filteredProduct.map((elem) => (
            <ProdCard key={elem.id} data={elem} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Product;
