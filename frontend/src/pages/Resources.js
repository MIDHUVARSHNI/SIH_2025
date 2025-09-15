import React from "react";
import { Container, Typography, List, ListItem, ListItemText } from "@mui/material";

function Resources() {
  return (
    <Container>
      <Typography variant="h5" gutterBottom>Resources</Typography>
      <List>
        <ListItem><ListItemText primary="Article: Coping with Stress" /></ListItem>
        <ListItem><ListItemText primary="Video: Mindfulness Techniques" /></ListItem>
        <ListItem><ListItemText primary="Self-Help Tool: Mood Tracker" /></ListItem>
      </List>
    </Container>
  );
}

export default Resources;
