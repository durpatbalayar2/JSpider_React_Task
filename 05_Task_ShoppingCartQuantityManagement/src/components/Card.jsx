import React from "react";

function Card({ data, increaseQty, decreaseQty, removeProduct }) {
  return (
    <>
      <div className="col-3">
        <div className="card m-3">
          <div className="card-body">
            <p>
              Name:{data.name}{" "}
              <span className="float-end btn btn-dark btn-sm">
                Total price: {data.price * data.quantity}
              </span>
            </p>
            <p>Price:{data.price}</p>
            <p>
              Qty:{" "}
              <span
                onClick={() => increaseQty(data.id)}
                className="btn btn-success btn-sm"
              >
                +
              </span>{" "}
              {data.quantity}{" "}
              <span
                onClick={() => decreaseQty(data.id)}
                className="btn btn-danger btn-sm"
              >
                -
              </span>
            </p>

            <button
              onClick={() => removeProduct(data.id)}
              className="btn btn-warning btn-sm"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
