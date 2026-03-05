import React from "react";
function App() {
  /* You will need to use a boolean state to manage the weather */
  const [Sunny, setSunny]= React.useState(True);
  

  function onSunClick() {
    // Complete this code when we click on Sunny Time
    setSunny(true);

  }

  function onRainClick() {
    // Complete this code when we click on Sunny Time
    setSunny(false);
  }

  function getTitle() {
    // This function manage the H1 text, depending on the weather
    return Sunny ? "Sunny Time" : "Rain Time";
  }

  function getBackgroundColor() {
    // This function manage the main class value, depending on the weather
    return Sunny ? "Rainy" : "Sunny";
  }


  return (
    <main>
      <h1>T{getTitle()}</h1>
      <button>onClick={onSunClick}Sunny Time</button>
      <button>onClick={onRainClick}Rain Time</button>
    </main>
  );
}

export default App;
