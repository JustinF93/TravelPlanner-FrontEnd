import React from "react";
import { Typography, Container } from "@mui/material";

const Home: React.FC = () => {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Welcome to Memory Map
      </Typography>
      <Typography variant="body2">
        Manage your trips, destinations, activities, and more.
      </Typography>
    </Container>
  );
};

export default Home;
