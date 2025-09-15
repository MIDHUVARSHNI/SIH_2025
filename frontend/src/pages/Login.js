
import React, { useState } from "react";
import { Container, Typography, TextField, Button, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      if (res.status === 401) {
        setError("User not found. Please register.");
        setTimeout(() => navigate("/register"), 1500);
        return;
      }
      const data = await res.json();
      if (data.success) {
        navigate("/"); // Go to dashboard
      } else {
        setError("Login failed. Try again.");
      }
    } catch (err) {
      setError("Server error. Try again later.");
    }
  };

  return (
    <Container maxWidth="sm">
      <Typography variant="h5" gutterBottom>Login</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <TextField label="Email" fullWidth margin="normal" value={email} onChange={e => setEmail(e.target.value)} />
      <TextField label="Password" type="password" fullWidth margin="normal" value={password} onChange={e => setPassword(e.target.value)} />
      <Button variant="contained" color="primary" fullWidth onClick={handleLogin}>Login</Button>
      <Button color="secondary" fullWidth onClick={() => navigate("/register")}>New user? Register</Button>
    </Container>
  );
}

export default Login;
