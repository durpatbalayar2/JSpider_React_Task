import React from "react";

function Card({ data }) {
  return (
    <>
      <div className="col-3">
        <div className="card m-3">
          <div className="card-body">
            <p>Name: {data.name}</p>
            <p>Marks: {data.marks}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Card;
