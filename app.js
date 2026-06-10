import React, { useState, useEffect } from "react";
import axios from "axios";
import "./app.css";

function App() {
  const [length, setLength] = useState(12);
  const [password, setPassword] = useState("");
  const [history, setHistory] = useState([]);

  const fetchPasswords = async () => {
    const res = await axios.get("http://localhost:5000/passwords");
    setHistory(res.data);
  };

  useEffect(() => {
    fetchPasswords();
  }, []);

  const generatePassword = async () => {
    const res = await axios.get(
      `http://localhost:5000/generate/${length}`
    );

    setPassword(res.data.password);
    fetchPasswords();
  };

  const deletePassword = async (id) => {
    await axios.delete(
      `http://localhost:5000/passwords/${id}`
    );

    fetchPasswords();
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    alert("Password Copied!");
  };

  const handleLengthChange = (e) => {
    const value = Number(e.target.value);
    setLength(value < 1 ? 1 : value);
  };

  return (
    <div className="container">
      <h1>Password Generator</h1>

      <input
        type="number"
        min="1"
        value={length}
        onChange={handleLengthChange}
      />

      <button onClick={generatePassword}>
        Generate Password
      </button>

      {password && (
        <div className="password-box">
          <p>{password}</p>
          <button onClick={copyPassword}>
            Copy
          </button>
        </div>
      )}

      <h2>Password History</h2>

      <ul>
        {history.map((item) => (
          <li key={item._id}>
            {item.password}

            <button
              onClick={() =>
                deletePassword(item._id)
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
