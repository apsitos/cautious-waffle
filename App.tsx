import React from "react";
import CountryTable from "./src/components/CountryTable";
// @ts-ignore
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Country Information Table</h1>
      <CountryTable />
    </div>
  );
}

export default App;
