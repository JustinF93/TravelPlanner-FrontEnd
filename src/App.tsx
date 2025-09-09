import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CssBaseline, ThemeProvider, Box } from "@mui/material";
import theme from "./theme/theme";

import ResponsiveLayout from "./components/ResponsiveLayout";
import Home from "./pages/HomePage/Home";
import TripsPage from "./pages/Trips/TripsView";
import TripDetailsPage from "./pages/TripDetails/TripDetailsPage";

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <ResponsiveLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Trips" element={<TripsPage />} />
            <Route path="/Trips/:tripId" element={<TripDetailsPage />} />
          </Routes>
        </ResponsiveLayout>
      </Router>
    </ThemeProvider>
  );
};

export default App;
