import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const FormPreview = () => {
  const { formId } = useParams();
  const [form, setForm] = useState(null);
  const [responses, setResponses] = useState({});

  useEffect(() => {
    fetch(`http://localhost:8080/api/forms/${formId}`)
      .then((res) => res.json())
      .then((data) => setForm({ ...data, fields: JSON.parse(data.fields) }));
  }, [formId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:8080/api/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ formId, responses }),
    });
    alert("Response submitted successfully!");
  };

  if (!form) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{form.title}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {form.fields.map((field) => (
          <div key={field.id}>
            <label className="block font-medium mb-1">{field.label}</label>
            {field.type === "text" && (
              <input
                type="text"
                className="border p-2 w-full"
                onChange={(e) => setResponses({ ...responses, [field.id]: e.target.value })}
              />
            )}
            {field.type === "checkbox" && (
              <input
                type="checkbox"
                onChange={(e) => setResponses({ ...responses, [field.id]: e.target.checked })}
              />
            )}
            {field.type === "dropdown" && (
              <select
                className="border p-2 w-full"
                onChange={(e) => setResponses({ ...responses, [field.id]: e.target.value })}
              >
                <option>Select...</option>
                {field.options.map((opt, idx) => (
                  <option key={idx}>{opt}</option>
                ))}
              </select>
            )}
            {field.type === "radio" && (
              field.options.map((opt, idx) => (
                <label key={idx} className="block">
                  <input
                    type="radio"
                    name={field.id}
                    value={opt}
                    onChange={(e) => setResponses({ ...responses, [field.id]: e.target.value })}
                  /> {opt}
                </label>
              ))
            )}
          </div>
        ))}
        <button type="submit" className="bg-blue-600 text-white px-4 py-2">Submit</button>
      </form>
    </div>
  );
};

export default FormPreview;