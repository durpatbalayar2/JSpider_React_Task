import React from "react";
import NavBar from "./components/NavBar";
import CustomButton from "./components/CustomButton";

function App() {
  return (
    <div>
      <NavBar />

      {/* 1. All props passed */}
      <CustomButton type="submit" label="Save Changes" bgColor="green" />

      {/* 2. Only label passed */}
      <CustomButton label="Submit" />

      {/* 3. Zero props passed */}
      <CustomButton />
    </div>
  );
}

export default App;
