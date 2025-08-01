import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const FormFiller = () => {
  const { formId } = useParams();
  const [form, setForm] = useState(null);
  const [responses, setResponses] = useState({});

  useEffect(() => {
    fetch(`http://localhost:8080/api/forms/${formId}`)
      .then((res) => res.json())
      .then((data) => {
        setForm(data);
        setResponses(
          JSON.parse(data.fields).reduce((acc, field) => {
            acc[field.id] = "";
            return acc;
          }, {})
        );
      });
  }, [formId]);

  const handleChange = (id, value) => {
    setResponses({ ...responses, [id]: value });
  };

  const handleSubmit = async () => {
    await fetch(`http://localhost:8080/api/responses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ formId, responses }),
    });
    alert("✅ Response submitted!");
  };

  if (!form) return <p>Loading...</p>;

  const fields = JSON.parse(form.fields);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">{form.title}</h2>
      {fields.map((field) => (
        <div key={field.id} className="mb-4">
          <label className="block mb-1 font-medium">{field.label}</label>
          {field.type === "text" && (
            <input
              className="border p-2 w-full"
              type="text"
              value={responses[field.id]}
              onChange={(e) => handleChange(field.id, e.target.value)}
            />
          )}
          {(field.type === "dropdown" || field.type === "radio") &&
            field.options.map((opt, idx) => (
              <div key={idx}>
                <label>
                  <input
                    type={field.type}
                    name={field.id}
                    value={opt}
                    checked={responses[field.id] === opt}
                    onChange={() => handleChange(field.id, opt)}
                  />{" "}
                  {opt}
                </label>
              </div>
            ))}
          {field.type === "checkbox" && (
            <input
              type="checkbox"
              checked={responses[field.id]}
              onChange={(e) => handleChange(field.id, e.target.checked)}
            />
          )}
        </div>
      ))}
      <button
        onClick={handleSubmit}
        className="bg-green-600 text-white px-4 py-2"
      >
        Submit
      </button>
    </div>
  );
};

export default FormFiller;
