import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const FormResponses = () => {
  const { formId } = useParams();
  const [responses, setResponses] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:8080/api/responses/form/${formId}`)
      .then((res) => res.json())
      .then(setResponses);
  }, [formId]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Form Responses</h1>
      {responses.map((resp, idx) => (
        <div key={idx} className="border p-3 mb-2">
          <pre>{JSON.stringify(resp.responses, null, 2)}</pre>
        </div>
      ))}
    </div>
  );
};

export default FormResponses;
