import { useState } from "react";
import Card from "./Card";

function Product() {
  const students = [
    { id: 1, name: "Arun", marks: 85 },
    { id: 2, name: "Priya", marks: 45 },
    { id: 3, name: "Karthik", marks: 92 },
    { id: 4, name: "Divya", marks: 35 },
    { id: 5, name: "Rahul", marks: 68 },
  ];

  const [studentData, setStudentData] = useState(students);

  const [filter, setFilter] = useState("all");

  let filterData = studentData.filter((elem) => {
    if (filter === "above50") {
      return elem.marks > 50;
    } else if (filter === "less50") {
      return elem.marks < 50;
    } else if (filter === "above80") {
      return elem.marks > 80;
    } else {
      return elem;
    }
  });

  return (
    <>
      <div>
        <button
          onClick={() => setFilter("above50")}
          className="btn btn-dark m-3 btn-sm"
        >
          Marks above than 50
        </button>

        <button
          onClick={() => setFilter("less50")}
          className="btn btn-dark m-3 btn-sm"
        >
          Marks less than 50
        </button>

        <button
          onClick={() => setFilter("above80")}
          className="btn btn-dark m-3 btn-sm"
        >
          Marks above 80
        </button>

        <button
          onClick={() => setFilter("all")}
          className="btn btn-dark m-3 btn-sm"
        >
          All
        </button>
      </div>

      <div className="container-fluid mt-3">
        <div className="row">
          {filterData.map((elem) => (
            <Card key={elem.id} data={elem} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Product;
