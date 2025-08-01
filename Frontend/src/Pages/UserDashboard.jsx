import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const UserDashboard = () => {
  const [forms, setForms] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/forms/public")
      .then((res) => res.json())
      .then((data) => setForms(data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Available Forms</h1>
      {forms.length === 0 ? (
        <p>No forms available</p>
      ) : (
        <ul className="space-y-4">
          {forms.map((form) => (
            <li
              key={form.id}
              className="p-4 border rounded shadow hover:bg-gray-50 transition"
            >
              <h2 className="text-xl font-semibold">{form.title}</h2>
              <Link
                to={`/fill/${form.id}`}
                className="text-blue-600 hover:underline"
              >
                Fill Form
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserDashboard;
