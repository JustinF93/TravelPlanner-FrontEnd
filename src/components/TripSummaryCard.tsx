import React, { useState, MouseEvent } from "react";
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import { CalendarToday, MoreHoriz } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { ITrip } from "../types/models";
import { TripViewModel } from "../pages/Trips/TripsViewModel";

interface Props {
  trip: ITrip | TripViewModel;
  onEdit?: () => void;
  onDelete?: () => void;
}

const TripSummaryCard: React.FC<Props> = ({ trip, onEdit, onDelete }) => {
  const navigate = useNavigate();
  const startDate = trip.startDate instanceof Date ? trip.startDate : new Date(trip.startDate);
  const endDate = trip.endDate instanceof Date ? trip.endDate : new Date(trip.endDate);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuClick = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation(); // Prevent card click
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => setAnchorEl(null);

  const handleEditClick = () => {
    handleMenuClose();
    onEdit?.();
  };

  const handleDeleteClick = () => {
    handleMenuClose();
    onDelete?.();
  };

  const handleCardClick = () => {
    navigate(`/trips/${trip.tripId}`);
  };

  return (
    <Card sx={{ mb: 2, cursor: "pointer", position: "relative" }} onClick={handleCardClick}>
      {/* Horizontal Meatball Menu */}
      <IconButton
        onClick={handleMenuClick}
        sx={{ position: "absolute", top: 8, right: 8, zIndex: 1 }}
        size="small"
      >
        <MoreHoriz />
      </IconButton>

      {/* Menu */}
      <div onClick={(e) => e.stopPropagation()}>
        <Menu anchorEl={anchorEl} open={open} onClose={handleMenuClose}>
          <MenuItem onClick={handleEditClick}>Edit</MenuItem>
          <MenuItem onClick={handleDeleteClick}>Delete</MenuItem>
        </Menu>
      </div>

      <CardContent>
        <Typography variant="h5" gutterBottom color="primary">
          {trip.title || "Untitled Trip"}
        </Typography>

        {trip.description && (
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {trip.description}
          </Typography>
        )}

        <Box display="flex" alignItems="center" mb={1}>
          <CalendarToday fontSize="small" sx={{ mr: 0.5 }} color="secondary" />
          <Typography variant="body2">
            {startDate.toLocaleDateString()} – {endDate.toLocaleDateString()}
          </Typography>
        </Box>

        <Box display="flex" gap={1} flexWrap="wrap">
          <Chip label="Planned" color="primary" size="small" />
          <Chip label="Vacation" color="secondary" size="small" />
        </Box>
      </CardContent>
    </Card>
  );
};

export default TripSummaryCard;