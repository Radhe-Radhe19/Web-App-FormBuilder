import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const FormList = () => {
  const [forms, setForms] = useState([]);
  const navigate = useNavigate();

  const fetchForms = async () => {
    const res = await fetch("http://localhost:8080/api/forms");
    const data = await res.json();
    setForms(data);
  };

  useEffect(() => {
    fetchForms();
  }, []);

  const deleteForm = async (id) => {
    await fetch(`http://localhost:8080/api/forms/${id}`, { method: "DELETE" });
    fetchForms();
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Forms Dashboard</h1>
      <button
        onClick={() => navigate("/builder")}
        className="mb-4 bg-green-600 text-white p-2 rounded"
      >
        + Create New Form
      </button>
      {forms.map((form) => (
        <div key={form.id} className="border rounded p-4 mb-3">
          <h2 className="text-xl font-semibold">{form.title || "Untitled Form"}</h2>
          <div className="flex gap-3 mt-2">
            <button onClick={() => navigate(`/form/${form.id}`)} className="bg-blue-500 px-3 py-1 text-white">Preview</button>
            <button onClick={() => navigate(`/builder/${form.id}`)} className="bg-yellow-500 px-3 py-1 text-white">Edit</button>
            <button onClick={() => navigate(`/responses/${form.id}`)} className="bg-purple-600 px-3 py-1 text-white">Responses</button>
            <button onClick={() => deleteForm(form.id)} className="bg-red-600 px-3 py-1 text-white">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FormList;