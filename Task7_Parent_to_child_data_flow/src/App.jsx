import React from "react";
import NavBar from "./components/NavBar";
import StudentRow from "./components/StudentRow";

function App() {
  const studentData = [
    {
      id: 1,
      name: "Ram",
      branch: "IT",
      score: 95,
    },
    {
      id: 2,
      name: "Sita",
      branch: "CSE",
      score: 85,
    },
    {
      id: 3,
      name: "Krishna",
      branch: "Cyber",
      score: 75,
    },
    {
      id: 4,
      name: "Radha",
      branch: "AI&ML",
      score: 99,
    },
  ];
  return (
    <div>
      <NavBar />

      <div className="container-fluid mt-3">
        <div className="row">
         <div className="col">
          <div className="card">
            <div className="card-body">
              <table className="table bordered" >
                <thead className="thead-dark">
                  <tr>
                    <th scope="col">S.No</th>
                    <th scope="col">Name</th>
                    <th scope="col">Branch</th>
                    <th scope="col"> Score</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    studentData.map((elem)=><StudentRow key={elem.id} data ={elem}/>)
                  }
                </tbody>
              </table>
            </div>
          </div>
         </div>
        </div>
      </div>
    </div>
  );
}

export default App;
