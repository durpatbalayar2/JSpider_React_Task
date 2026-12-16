import React from "react";
import NavBar from "./components/NavBar";
import SectionBox from "./components/SectionBox";

function App() {
  return (
    <div>
      <NavBar />

      <SectionBox>
        <h2>User Profile</h2>
        <p>Name: Rahul</p>
        <p>Role: MERN Stack Developer</p>
      </SectionBox>

      <SectionBox>
        <h2>Skills</h2>
        <ul>
          <li>JavaScript</li>
          <li>React</li>
          <li>Node.js</li>
          <li>MongoDB</li>
        </ul>
      </SectionBox>
    </div>
  );
}

export default App;
