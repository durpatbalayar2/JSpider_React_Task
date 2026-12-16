import React from "react";
import NavBar from "./components/NavBar";

``
import WithOutJSX from "./components/WithOutJSX";
import WithJSX from "./components/WithJSX";



function App() {
  return (
    <div>
      <NavBar />

      <WithOutJSX/>
      <WithJSX/>

     
    </div>
  );
}

export default App;
