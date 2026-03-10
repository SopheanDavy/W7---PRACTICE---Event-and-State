import React from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [numA, setNumA] = React.useState("");
  const [numB, setNumB] = React.useState("");
  const [result, setResult] = React.useState("");
  const [error, setError] = React.useState(false);
  /* You will need some function to handle the key pressed and button events */
function onA(event) {
    setNumA(event.target.value);
  }

function onB(event) {
    setNumB(event.target.value);
  }

function handleCompute() {
    const valA = Number(numA);
    const valB = Number(numB);

    if (isNaN(valA) || isNaN(valB)) {
    setResult("A and B shall be numbers !");
    setError(true);
  } else {
    setResult(valA + valB);
    setError(false);
  }
}

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input 
      disabled
      value={result}
      style={{ color: error ? "red" : "white" }}
      />
      <button onClick={handleCompute}>Compute</button>
    </main>
  );
}

export default App;
