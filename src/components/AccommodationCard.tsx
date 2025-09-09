import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  useTheme,
  Paper,
  Divider,
  IconButton,
  useMediaQuery,
} from "@mui/material";
import HotelIcon from "@mui/icons-material/Hotel";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { IAccommodation } from "../types/models";
import { TripDetailsViewModel } from "../pages/TripDetails/TripDetailsViewModel";

interface Props {
  destinationId: number;
}

const AccommodationCard: React.FC<Props> = ({ destinationId }) => {
  const [accommodations, setAccommodations] = useState<IAccommodation[]>([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const fetchAccommodations = async () => {
      setLoading(true);
      try {
        const data = await TripDetailsViewModel.fetchAccommodations([destinationId]);
        setAccommodations(data);
      } catch (err) {
        console.error("Error fetching accommodations:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAccommodations();
  }, [destinationId]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="100%">
        <CircularProgress sx={{ color: theme.palette.primary.main }} />
      </Box>
    );
  }

  if (accommodations.length === 0) {
    return (
      <Typography
        color="text.secondary"
        sx={{ p: 2, textAlign: "center", fontStyle: "italic" }}
      >
        No accommodations found.
      </Typography>
    );
  }

  return (
    <Box
      display="flex"
      flexDirection="column"
      gap={2}
      sx={{ width: "100%", overflowY: "auto", p: 1 }}
    >
      {accommodations.map((acc, index) => (
        <Paper
          key={acc.accommodationId}
          elevation={2}
          sx={{ p: 2, borderRadius: 2, bgcolor: "white" }}
        >
          <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
            <Box display="flex" alignItems="center" gap={1}>
              <HotelIcon color="primary" />
              <Typography variant="subtitle1" fontWeight="bold">
                {acc.name}
              </Typography>
            </Box>
            {acc.address && (
              <IconButton
                size="small"
                color="primary"
                component="a"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  acc.address
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LocationOnIcon />
              </IconButton>
            )}
          </Box>

          {acc.address && (
            <Typography variant="body2" color="text.secondary" mb={1}>
              {acc.address}
            </Typography>
          )}

          <Box display="flex" alignItems="center" gap={1}>
            <CalendarMonthIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              Check in:{" "}
              {acc.checkInDate
                ? new Date(acc.checkInDate).toLocaleDateString()
                : "-"}{" "}
              | Check out:{" "}
              {acc.checkOutDate
                ? new Date(acc.checkOutDate).toLocaleDateString()
                : "-"}
            </Typography>
          </Box>

          {index < accommodations.length - 1 && <Divider sx={{ mt: 1 }} />}
        </Paper>
      ))}
    </Box>
  );
};

export default AccommodationCard;
