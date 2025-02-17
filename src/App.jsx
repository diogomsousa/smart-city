import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import "./App.css";
import ViewEntities from "./pages/ViewEntities";
import ModifyEntity from "./pages/ModifyEntity";

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/modify-entity" element={<ModifyEntity />} />
        <Route path="/view-entities" element={<ViewEntities />} />
      </Routes>
    </Router>

  );
}

export default App;
