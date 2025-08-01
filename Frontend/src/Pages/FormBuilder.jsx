import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const fieldTypes = ["text", "checkbox", "radio", "dropdown"];

const FormBuilder = () => {
  const [title, setTitle] = useState("Untitled Form");
  const [fields, setFields] = useState([]);
  const { formId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (formId) {
      fetch(`http://localhost:8080/api/forms/${formId}`)
        .then((res) => res.json())
        .then((data) => {
          setTitle(data.title);
          setFields(JSON.parse(data.fields));
        });
    }
  }, [formId]);

  const handleFieldChange = (index, field) => {
    const newFields = [...fields];
    newFields[index] = field;
    setFields(newFields);
  };

  const saveForm = async () => {
    const form = {
      title,
      fields: JSON.stringify(fields),
    };
    const method = formId ? "PUT" : "POST";
    const url = formId ? `http://localhost:8080/api/forms/${formId}` : "http://localhost:8080/api/forms";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        alert("✅ Form saved successfully!");
        navigate("/");
      } else {
        alert("❌ Failed to save the form. Please try again.");
      }
    } catch (error) {
      alert("⚠️ Error occurred while saving: " + error.message);
    }
  };

  const addField = (type) => {
    setFields([
      ...fields,
      {
        id: Date.now(),
        type,
        label: "New Field",
        options: type === "dropdown" || type === "radio" ? ["Option 1", "Option 2"] : [],
      },
    ]);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Form Builder</h1>
      <input
        className="border p-2 w-full mb-4"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Form Title"
      />
      <div className="flex gap-2 mb-4">
        {fieldTypes.map((type) => (
          <button
            key={type}
            onClick={() => addField(type)}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            + {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </div>
      {fields.map((field, idx) => (
        <div key={field.id} className="border rounded p-4 mb-2">
          <input
            type="text"
            className="border p-1 w-full mb-2"
            value={field.label}
            onChange={(e) =>
              handleFieldChange(idx, { ...field, label: e.target.value })
            }
            placeholder="Field Label"
          />
          {(field.type === "dropdown" || field.type === "radio") && (
            <textarea
              className="border p-1 w-full"
              value={field.options.join("\n")}
              onChange={(e) =>
                handleFieldChange(idx, {
                  ...field,
                  options: e.target.value.split("\n"),
                })
              }
              placeholder="Enter options line by line"
            />
          )}
        </div>
      ))}
      <button
        onClick={saveForm}
        className="bg-green-600 text-white px-4 py-2 mt-4"
      >
        Save Form
      </button>
    </div>
  );
};

export default FormBuilder;
