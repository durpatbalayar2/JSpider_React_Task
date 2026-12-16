import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1>Count:{count}</h1>

      <div className="container-fluid">
        <div className="row">
          <div className="col d-flex gap-3">
            <button
              onClick={() => setCount((prev) => prev + 1)}
              className="btn btn-warning btn-sm"
            >
              +1
            </button>

            <button
              onClick={() => setCount((prev) => prev + 5)}
              className="btn btn-primary btn-sm"
            >
              +5
            </button>

            <button
              onClick={() => setCount((prev) => (prev > 0 ? prev - 1 : prev))}
              className="btn btn-danger btn-sm"
            >
              -1
            </button>

            <button onClick={()=> setCount(0)} className="btn btn-dark btn-sm">Reset</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Counter;
