import React, { useState } from "react";
import Card from "./Card";

function Employee() {
  const employees = [
    { id: 1, name: "Arun", gender: "Male", salary: 25000 },
    { id: 2, name: "Priya", gender: "Female", salary: 30000 },
    { id: 3, name: "Karthik", gender: "Male", salary: 28000 },
    { id: 4, name: "Divya", gender: "Female", salary: 35000 },
    { id: 5, name: "Rahul", gender: "Male", salary: 32000 },
  ];

  const [employeeData, setEmployeeData] = useState(employees);

  const [filteredEmp, setFilteredEmp] = useState(employees);

  function greaterThan() {
    let result = employeeData.filter((elem) => elem.salary > 30000);

    setFilteredEmp(result);
  }

  function salLessThan() {
    let result = employeeData.filter((elem) => elem.salary < 30000);
    setFilteredEmp(result);
  }

  function salBetween() {
    let result = employeeData.filter(
      (elem) => elem.salary >= 20000 && elem.salary <= 40000,
    );
    setFilteredEmp(result);
  }

  return (
    <>
      <h4 className="float-end p-2">Total Employee: {filteredEmp.length}</h4>

      <div className="p-2 d-flex gap-3">
        <button onClick={greaterThan} className="btn btn-success">
          Salary greater than 30000
        </button>

        <button onClick={salLessThan} className="btn btn-danger">
          Salary less than 30000
        </button>

        <button onClick={salBetween} className="btn btn-secondary">
          Salary between 20000 and 40000
        </button>
      </div>

      <div className="container-fluid mt-3">
        <div className="row">
          {filteredEmp.map((elem) => (
            <Card key={elem.id} data={elem} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Employee;
