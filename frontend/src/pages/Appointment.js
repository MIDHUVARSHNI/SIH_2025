import React from "react";
import { Container, Typography, TextField, Button } from "@mui/material";

function Appointment() {
  return (
    <Container maxWidth="sm">
      <Typography variant="h5" gutterBottom>Book an Appointment</Typography>
      <TextField label="Date" type="date" fullWidth margin="normal" InputLabelProps={{ shrink: true }} />
      <TextField label="Time" type="time" fullWidth margin="normal" InputLabelProps={{ shrink: true }} />
      <Button variant="contained" color="primary" fullWidth>Book</Button>
    </Container>
  );
}

export default Appointment;
