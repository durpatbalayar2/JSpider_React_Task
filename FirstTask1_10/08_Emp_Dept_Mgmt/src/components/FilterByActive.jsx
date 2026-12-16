import React from "react";

function FilterByActive({ filter, setFilter }) {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-5">
            <div className="d-flex  gap-2">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="form-select"
              >
                <option value="" disabled>
                  Sort the employees by:
                </option>

                <option value="active">Active Member</option>

                <option value="inactive">Inactive Member</option>
              </select>

              <button
                onClick={() => setFilter("")}
                className="mt-3 btn btn-warning "
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default FilterByActive;
