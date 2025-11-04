import "./App.css";
import Display from "./componenets/Display";
import Buttons from "./componenets/Buttons";
import { useState } from "react";
function App() {
  const [btn, setbtn] = useState("");
  const buttons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    ".",
    "=",
    "+",
    "C",
  ];
  const handleClick = (val) => {
    if (val === "=") {
      const result = eval(btn);
      setbtn(result);
    } else if (val === "C") {
      setbtn("");
    } else {
      const newBtn = btn + val;
      setbtn(newBtn);
    }
  };
  return (
    <center>
      <h1 className="text-2xl">REACT CALCULATOR</h1>
      <div className="container bg-blue-200 mt-3 py-5 w-md rounded-2xl">
        <div className="main bg-purple-200 w-sm py-3 rounded-2xl">
          <Display btn={btn} />
          <Buttons btn={buttons} handleClick={handleClick} />
        </div>
      </div>
    </center>
  );
}

export default App;
