import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import RecipePage from "./components/RecipePage";
import WorkoutPage from "./components/WorkoutPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/receitas" element={<RecipePage />} />
          <Route path="/treinos" element={<WorkoutPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;