import React, { useState } from "react";

function FaqItem({ data }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="col-10 m-3">
        <div className="card">
          <div className="card-header d-flex justify-content-between">
            <h4 className="d-flex gap-3">
              Q{data.id}. {data.question}
            </h4>
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="btn btn-sm btn-primary px-3"
            >
              {isOpen ? "-" : "+"}
            </button>
          </div>

          {isOpen && (
            <div className="card-body">
              <p className=" fw-semibold  fst-italic">{data.answer}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default FaqItem;
