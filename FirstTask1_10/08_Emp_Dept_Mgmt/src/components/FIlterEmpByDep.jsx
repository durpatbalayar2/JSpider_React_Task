import React from "react";

function FIlterEmpByDep({ filterDept, setFilterDept }) {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-5">
            <div className="d-flex  gap-3">
              <select
                value={filterDept}
                onChange={(e) => setFilterDept(e.target.value)}
                className="form-select"
              >
                <option value="" disabled>
                  Filter Emp By Department
                </option>
                <option value="it">IT</option>
                <option value="hr">HR</option>
                <option value="finance">Finance</option>
              </select>

              <button
                onClick={() => setFilterDept("")}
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

export default FIlterEmpByDep;
