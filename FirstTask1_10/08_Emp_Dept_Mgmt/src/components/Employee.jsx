import React, { useEffect, useState } from "react";
import Card from "./Card";
import FilterByActive from "./FilterByActive";
import FIlterEmpByDep from "./FIlterEmpByDep";

function Employee() {
  const [filter, setFilter] = useState("");
  const [filterDept, setFilterDept] = useState("");

  const initialEmployees = [
    { id: 1, name: "Arun", department: "IT", active: true },
    { id: 2, name: "Priya", department: "HR", active: false },
    { id: 3, name: "Karthik", department: "IT", active: true },
    { id: 4, name: "Divya", department: "Finance", active: true },
    { id: 5, name: "Rahul", department: "HR", active: true },
  ];

  const [employees, setEmployees] = useState(initialEmployees);
  const [employeeData, setEmployeeData] = useState(initialEmployees);

  let Total_Active = employees.filter((elem) => elem.active === true);

  function filterEmployees() {
    // Filter By Active

    let filterByActive = employees.filter((elem) => {
      if (filter === "active") {
        return elem.active === true;
      } else if (filter === "inactive") {
        return elem.active === false;
      }
      return true;
    });

    // Filter By Department

    let filterByDept = filterByActive.filter((elem) => {
      if (filterDept === "it") {
        return elem.department.toLowerCase() === "it";
      } else if (filterDept === "hr") {
        return elem.department.toLowerCase() === "hr";
      } else if (filterDept === "finance") {
        return elem.department.toLowerCase() === "finance";
      } else {
        return elem.department;
      }
    });

    setEmployeeData(filterByDept);
  }

  function handleStatus(id) {
    setEmployees((prev) =>
      prev.map((elem) => {
        if (elem.id === id) {
          return { ...elem, active: !elem.active };
        }

        return elem;
      }),
    );
  }

  useEffect(() => {
    filterEmployees();
  }, [filter, filterDept , employees]);

  return (
    <>
      <div className="container-fluid">
        <h4 className="float-end btn btn-primary mt-1">
          Active Employee:{Total_Active.length}
        </h4>

        <div className="container-fluid mt-3">
          <div className="row d-flex gap-4 ">
            <FilterByActive filter={filter} setFilter={setFilter} />

            <FIlterEmpByDep
              filterDept={filterDept}
              setFilterDept={setFilterDept}
            />
          </div>
        </div>

        <div className="row mt-5 ">
          {employeeData.map((elem) => (
            <Card key={elem.id} data={elem} handleStatus={handleStatus} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Employee;
