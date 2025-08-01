import React from "react";
import { Routes, Route } from "react-router-dom";
import FormBuilder from "./Pages/FormBuilder";
import FormList from "./Pages/FormList";
import FormPreview from "./Pages/FormPreview";
import FormResponses from "./Pages/FormResponses";
import FormFiller from "./Pages/FormFiller";
import LoginPage from "./Pages/LoginPage";
import UserDashboard from "./Pages/UserDashboard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <Routes>
        <Route path="/" element={<FormList />} />
        <Route path="/builder/:formId?" element={<FormBuilder />} />
        <Route path="/form/:formId" element={<FormPreview />} />
        <Route path="/responses/:formId" element={<FormResponses />} />
        <Route path="/fill/:formId" element={<FormFiller />} />
        <Route path="/login" element={<LoginPage />} /> 
        <Route path="/dashboard" element={<UserDashboard />} />
        
      </Routes>
    </div>
  );
}

export default App;