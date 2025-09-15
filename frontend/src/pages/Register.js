import React from "react";
import { Container, Typography, TextField, Button } from "@mui/material";

function Register() {
  return (
    <Container maxWidth="sm">
      <Typography variant="h5" gutterBottom>Register</Typography>
      <TextField label="Name" fullWidth margin="normal" />
      <TextField label="Email" fullWidth margin="normal" />
      <TextField label="Password" type="password" fullWidth margin="normal" />
      <Button variant="contained" color="primary" fullWidth>Register</Button>
    </Container>
  );
}

export default Register;
