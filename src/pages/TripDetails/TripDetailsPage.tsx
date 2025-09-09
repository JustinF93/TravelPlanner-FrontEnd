import React, { useEffect, useState } from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { ITrip, IDestination } from "../../types/models";
import {
  Box,
  Grid,
  Typography,
  CircularProgress,
  useTheme,
} from "@mui/material";
import { TripDetailsViewModel } from "./TripDetailsViewModel";
import TripSummaryCard from "../../components/TripSummaryCard";
import DestinationCard from "../../components/DestinationCard";

const TripDetailsPage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const [trip, setTrip] = useState<ITrip | null>(null);
  const [destinations, setDestinations] = useState<IDestination[]>([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();

  useEffect(() => {
    const loadTrip = async () => {
      if (!tripId) return;
      try {
        const tripData = await TripDetailsViewModel.fetchTrip(Number(tripId));
        setTrip(tripData);
        const destData =
          await TripDetailsViewModel.fetchDestinationsWithActivities(
            Number(tripId)
          );
        setDestinations(destData || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadTrip();
  }, [tripId]);

  if (loading)
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="50vh"
      >
        <CircularProgress sx={{ color: theme.palette.primary.main }} />
      </Box>
    );

  if (!trip)
    return (
      <Typography sx={{ color: theme.palette.error.main }}>
        Trip not found.
      </Typography>
    );

  const todayString = new Date().toDateString();

  return (
    <Box
      padding={2}
      sx={{
        backgroundColor: theme.palette.neutral.main,
        minHeight: "100vh",
      }}
    >
      {/* Trip Summary Card */}
      <Box mb={3}>
        <TripSummaryCard trip={trip} />
      </Box>

      {/* Destinations */}
      <Grid container spacing={3}>
        {destinations.length === 0 && (
          <Typography>No destinations found.</Typography>
        )}
        {destinations.map((dest) => (
          <Grid size={12} key={dest.destinationId}>
            <DestinationCard destination={dest} todayString={todayString} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default TripDetailsPage;