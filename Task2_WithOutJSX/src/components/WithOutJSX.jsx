import React from "react";
function WithOutJSX() {
  return React.createElement(
    "div",
    { className: "box" },
    React.createElement("h2", null, "Hello Babel"),
    React.createElement("p", null, "Transpiled to JS"),
  );
}

export default WithOutJSX;
