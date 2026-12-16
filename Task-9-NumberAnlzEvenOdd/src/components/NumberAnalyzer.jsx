import React, { useState } from "react";

function NumberAnalyzer() {
  const [inputNum, setInputNum] = useState("");

  const [number, setNumber] = useState(null);

  function handleClick() {
    if (inputNum.trim() === "") return;
    setNumber(Number(inputNum));
  }
  return (
    <>
      <div className="container-fluid mt-3">
        <div className="row">
          <div className="col-2 ">
            <input
              value={inputNum}
              onChange={(e) => setInputNum(e.target.value)}
              className="form-control"
              type="number"
              placeholder="Enter a umber"
            />
            <button
              onClick={handleClick}
              className="btn btn-primary btn-sm mt-3 px-3"
            >
              Click
            </button>
          </div>
        </div>
      </div>

      {number !== null && (
        <div className="container-fluid mt-3">
          <div className="row">
            <div className="col-3">
              <div className="card">
                <div className="card-body">
                  <h4>
                    Even/Odd: {number}{" "}
                    <span>{number % 2 === 0 ? "Even" : "Odd"}</span>
                  </h4>
                  <h5>
                    Positive/Negative: {number}{" "}
                    <span>{number > 0 ? "Positive" : "Negative"}</span>{" "}
                  </h5>
                  <p>Divsible by 5(YES/NO):{number % 5 === 0 ? "Yes" : "No"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default NumberAnalyzer;
