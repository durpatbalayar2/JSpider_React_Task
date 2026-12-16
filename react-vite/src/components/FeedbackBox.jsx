import React, { useState } from "react";

function FeedbackBox() {
  const [textareaVal, setTextareaVal] = useState("");

  const charCount = textareaVal.length;
  const wordCount =
    textareaVal.trim() === "" ? 0 : textareaVal.trim().split(/\s+/).length;

  return (
    <div className="container-fluid mt-3">
      <div className="row">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <label htmlFor="text" className="form-label fw-bold">
                Feedback
              </label>
              <textarea
                value={textareaVal}
                onChange={(e) => setTextareaVal(e.target.value)}
                className="form-control"
                id="text"
                rows="4"
                placeholder="Enter your feedback..."
              ></textarea>

              <div className="d-flex align-items-center gap-3 mt-3 flex-wrap">
                <span className="badge bg-success">
                  Character Count: {charCount}
                </span>
                <span className="badge bg-primary">
                  Word Count: {wordCount}
                </span>

                <p className="mb-0 ms-auto fst-italic small">
                  {charCount > 150 ? (
                    <span className="text-danger fw-bold">
                      Warning: Character count exceeds 150!
                    </span>
                  ) : (
                    <span className="text-success">
                      You have {150 - charCount} characters remaining
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeedbackBox;
