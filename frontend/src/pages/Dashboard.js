import React from "react";
import { Container, Typography } from "@mui/material";

function Dashboard() {
  return (
    <Container sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
      <Typography variant="h4" gutterBottom align="center" sx={{ mt: 4 }}>
        Welcome to the Mental Health Dashboard
      </Typography>
      <img
        src="https://img.freepik.com/free-vector/healthcare-people-concept-illustration_52683-36023.jpg"
        alt="Human Health"
        style={{ display: 'block', margin: '0 auto', width: '100%', maxWidth: 400, borderRadius: 12, marginBottom: 24 }}
      />
      <div style={{ height: 24 }} />
      <Typography align="center">
        Overview of your health status, upcoming appointments, and recent activity.
      </Typography>
    </Container>
  );
}

export default Dashboard;