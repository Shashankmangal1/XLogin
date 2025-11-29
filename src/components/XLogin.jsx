import React, { useState } from "react";

export default function XLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); 

  function handleSubmit(e) {
    e.preventDefault();

    
    if (!username || !password) {
      setMessage("");
      setMessageType("");
      return;
    }

    if (username === "user" && password === "password") {
      setMessage("Welcome, user!");
      setMessageType("success");
    } else {
      setMessage("Invalid username or password");
      setMessageType("error");
    }
  }

  const messageStyle =
    messageType === "success" ? { color: "green" } : messageType === "error" ? { color: "red" } : {};

  return (
    <div className="container">
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            value={username}
            required
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit">Submit</button>

        <p className="msg" role="status" style={messageStyle}>
          {message}
        </p>
      </form>
    </div>
  );
}
