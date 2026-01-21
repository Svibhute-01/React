import { useState, useCallback } from "react";
import "./App.css";

const App = () => {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(7);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includeSpecial, setIncludeSpecial] = useState(false);


  const generatePass = useCallback(() => {
    let pass = "";
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (includeNumbers) {
      chars += "0123456789";
    }

    if (includeSpecial) {
      chars += "@#$*!%^&";
    }

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * chars.length);
      pass += chars.charAt(index);
    }

    setPassword(pass);
  }, [length, includeNumbers, includeSpecial]);


  const copyPassword = () => {
  if (!password) return;

  navigator.clipboard.writeText(password);
  alert("Password copied to clipboard!");
};


  return (
    <div className="container">
      <div className="card">
        <h2 className="title">🔐 Password Generator</h2>

        <div className="password-box">
          <input
            type="text"
            value={password}
            placeholder="Your password"
            readOnly
            className="password-input"
          />
          <button className="copy-btn" onClick={copyPassword}>Copy</button>
        </div>

        <div className="range-box">
          <label>
            Password Length: <span>{length}</span>
          </label>
          <input
            type="range"
            min="6"
            max="20"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </div>

        <div className="options">
          <label>
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={() => setIncludeNumbers(!includeNumbers)}
            />
            Include Numbers
          </label>

          <label>
            <input
              type="checkbox"
              checked={includeSpecial}
              onChange={() => setIncludeSpecial(!includeSpecial)}
            />
            Include Special Characters
          </label>
        </div>

        <button className="generate-btn" onClick={generatePass}>
          Generate Password
        </button>
      </div>
    </div>
  );
};

export default App;
