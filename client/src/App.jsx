import React from "react";
import QuoteGenerator from "./components/QuoteGenerator";
import WeatherModule from "./components/WeatherModule";
import CurrencyConverter from "./components/CurrencyConverter";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>🌐 InfoHub</h1>

      <QuoteGenerator />
      <hr style={{ margin: "40px 0" }} />

      <WeatherModule />
      <hr style={{ margin: "40px 0" }} />

      <CurrencyConverter />
    </div>
  );
}

export default App;
