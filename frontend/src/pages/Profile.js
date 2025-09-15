import React from "react";
import { Container, Typography, TextField, Button } from "@mui/material";

function Profile() {
  return (
    <Container maxWidth="sm">
      <Typography variant="h5" gutterBottom>Profile</Typography>
      <TextField label="Name" fullWidth margin="normal" value="Student Name" disabled />
      <TextField label="Email" fullWidth margin="normal" value="student@email.com" disabled />
      <Button variant="contained" color="primary" fullWidth>Edit Profile</Button>
    </Container>
  );
}

export default Profile;
