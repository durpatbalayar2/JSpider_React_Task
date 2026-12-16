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

  const [displayGender, setDisplayGender] = useState("all");

  let filteredData =
    displayGender === "all"
      ? employeeData
      : employeeData.filter(
          (elem) => elem.gender.toLowerCase() === displayGender,
        );

  return (
    <div className="p-2"> 
      <div>
        <h3>Task1: Employee Gender Filter</h3>
      </div>
      <div className=" d-flex  justify-content-center  mt-4 gap-3 ">
        <h4>Select:</h4>
        <button
          onClick={() => setDisplayGender("all")}
          className="btn btn-dark px-4 py-1"
        >
          All
        </button>

        <button
          onClick={() => setDisplayGender("male")}
          className="btn btn-success px-4 py-1"
        >
          Male
        </button>

        <button
          onClick={() => setDisplayGender("female")}
          className="btn btn-primary px-4 py-1"
        >
          Female
        </button>
      </div>

      <div className="container-fluid mt-3">
        <div className="row">
          {filteredData.map((elem) => (
            <Card key={elem.id} data={elem} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Employee;
