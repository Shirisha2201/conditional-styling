import { useState } from "react";
import "./App.css";

function App() {
  const [isRed, setIsRed] = useState(true);

  return (
    <div className="container">
      <div
        style={{
          backgroundColor: isRed ? "red" : "blue",
          color: "white",
          padding: "20px",
          marginBottom: "20px",
          textAlign: "center",
        }}
      >
        This div changes color
      </div>

      <button onClick={() => setIsRed(!isRed)}>
        Change Color
      </button>
    </div>
  );
}

export default App;
