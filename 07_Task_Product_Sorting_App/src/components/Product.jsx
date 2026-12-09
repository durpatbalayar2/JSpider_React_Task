import React from "react";
import { useState } from "react";
import Card from "./Card";

function Product() {
  const products = [
    { id: 1, name: "Laptop", price: 75000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1500 },
    { id: 4, name: "Monitor", price: 12000 },
    { id: 5, name: "Mobile", price: 25000 },
  ];

  const [select, setSelect] = useState("");

  let sortedData = [...products].sort((a, b) => {
    if (select === "lowtohigh") {
      return a.price - b.price;
    } else if (select === "hightolow") {
      return b.price - a.price;
    } else if (select === "alphabetic") {
      return a.name.localeCompare(b.name);
    } else {
      return 0;  // default order
    }
  });

  const handleReset = () => {
    setSelect("");
  };

  return (
    <>
      <div className="container-fluid m-4">
        <div className="row">
          <div className="col-4">
            <select
              value={select}
              onChange={(e) => setSelect(e.target.value)}
              className="form-select"
              id="product"
            >
              <option value="" disabled>
                Sort products by:
              </option>

              <option value="lowtohigh">Price:Low to High</option>
              <option value="hightolow">Price:High to Low</option>
              <option value="alphabetic">Alphabetic:A-Z</option>
            </select>

            <button
              onClick={handleReset}
              className="btn btn-success btn-sm mt-3"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="container-fluid">
        <div className="row">
          {sortedData.map((elem) => (
            <Card key={elem.id} data={elem} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Product;
