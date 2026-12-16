import React, { useState } from "react";

import Card from "./Card";

function Product() {
  const initialCart = [
    { id: 1, name: "Laptop", price: 50000, quantity: 1 },
    { id: 2, name: "Mouse", price: 500, quantity: 2 },
    { id: 3, name: "Keyboard", price: 1500, quantity: 1 },
  ];

  const [productData, setProductData] = useState(initialCart);

  function increaseQty(id) {
    let result = productData.map((elem) =>
      elem.id === id ? { ...elem, quantity: elem.quantity + 1 } : elem,
    );

    setProductData(result);
  }

  function decreaseQty(id) {
    let result = productData.map((elem) =>
      elem.id === id
        ? {
            ...elem,
            quantity: elem.quantity > 0 ? elem.quantity - 1 : 0,
          }
        : elem,
    );

    setProductData(result);
  }

  function removeProduct(id) {
    let res = productData.filter((elem) => {
      if (elem.id !== id) {
        return elem;
      }
    });

    setProductData(res);
  }

  return (
    <div>
      <div className="container-fluid">
        <div className="row">
          {productData.map((elem) => (
            <Card
              key={elem.id}
              data={elem}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeProduct={removeProduct}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Product;
