import React from "react";
import { useState } from "react";
import Card from "./Card";

function Product() {
  const products = [
    { id: 1, name: "iPhone 15", price: 60000 },
    { id: 2, name: "Samsung S24", price: 70000 },
    { id: 3, name: "OnePlus 12", price: 50000 },
    { id: 4, name: "Redmi Note 13", price: 18000 },
    { id: 5, name: "iPhone 14", price: 45000 },
  ];

  const [search, setSearch] = useState("");

  function handleSearch(e) {
    setSearch(e.target.value);
  }

  let filteredData = products.filter((elem) =>
    elem.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <div style={{ width: "300px", margin: "20px" }}>
        <input
          onChange={handleSearch}
          value={search}
          className=" form-control mt-2"
          type="text"
          placeholder="Search products...."
        />
      </div>

      <div className="container-fluid">
        <div className="row">
          {filteredData.map((elem) => (
            <Card key={elem.id} data={elem} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Product;
