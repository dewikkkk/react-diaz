import { useState } from "react";
import Button from "./button.jsx";

function App() {
  const [color, setColor] = useState("red");

  return (
    <>
      <h1>{color}</h1>
      <button onClick={() => setColor("blue")}>Change color</button>
    </>
  );
}

export default App;
