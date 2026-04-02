import React, { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Validation rules
  const rules = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  const isStrongPassword =
    rules.length && rules.uppercase && rules.number && rules.special;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login Successful!");
  };

  return (
    <div style={styles.container}>
      <h2>🔐 Strong Password Validator</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        {/* Validation Feedback */}
        <div style={styles.rules}>
          <Rule text="At least 8 characters" valid={rules.length} />
          <Rule text="At least 1 uppercase letter" valid={rules.uppercase} />
          <Rule text="At least 1 number" valid={rules.number} />
          <Rule text="At least 1 special character" valid={rules.special} />
        </div>

        <button
          type="submit"
          disabled={!isStrongPassword}
          style={{
            ...styles.button,
            backgroundColor: isStrongPassword ? "#4CAF50" : "#ccc",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

// Reusable rule component
function Rule({ text, valid }) {
  return (
    <p style={{ color: valid ? "green" : "red", margin: "4px 0" }}>
      {valid ? "✅" : "❌"} {text}
    </p>
  );
}

const styles = {
  container: {
    width: "350px",
    margin: "50px auto",
    fontFamily: "Arial",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "10px",
    margin: "8px 0",
    fontSize: "16px",
  },
  rules: {
    textAlign: "left",
    margin: "10px 0",
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    border: "none",
    cursor: "pointer",
    color: "#fff",
  },
};

export default App;