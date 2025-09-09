import React, { useEffect, useState } from "react";
import { Container, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, Fab } from "@mui/material";
import TripSummaryCard from "../../components/TripSummaryCard";
import { TripViewModel } from "./TripsViewModel";
import { FormModal } from "../../components/FormModal";
import AddIcon from "@mui/icons-material/Add";

const TripsPage: React.FC = () => {
  const [trips, setTrips] = useState<TripViewModel[]>([]);
  const [selectedTrip, setSelectedTrip] = useState<TripViewModel | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [tripToDelete, setTripToDelete] = useState<TripViewModel | null>(null);

  // Load trips on mount
  useEffect(() => {
    const loadTrips = async () => {
      const userId = 1; // Replace with actual logged-in user ID
      const data = await TripViewModel.fetchTripsByUser(userId);
      setTrips(data);
    };
    loadTrips();
  }, []);

  // Open edit modal
  const handleEdit = (trip: TripViewModel) => {
    setSelectedTrip(trip);
    setEditOpen(true);
  };

  const handleEditSubmit = async (updatedTrip: TripViewModel) => {
    const savedTrip = await TripViewModel.updateTrip(updatedTrip);
    setTrips((prev) =>
      prev.map((t) => (t.tripId === savedTrip.tripId ? savedTrip : t))
    );
  };

  // Add new trip
  const handleCreateSubmit = async (newTripValues: TripViewModel) => {
    const newTrip = await TripViewModel.createTrip(newTripValues);
    setTrips((prev) => [...prev, newTrip]);
  };

  // Delete flow
  const confirmDelete = (trip: TripViewModel) => {
    setTripToDelete(trip);
    setDeleteConfirmOpen(true);
  };

  const handleDelete = async () => {
    if (!tripToDelete) return;
    await TripViewModel.deleteTrip(tripToDelete.tripId!);
    setTrips((prev) => prev.filter((t) => t.tripId !== tripToDelete.tripId));
    setDeleteConfirmOpen(false);
    setTripToDelete(null);
  };

  return (
    <Container sx={{ mt: 4 }}>

      {/* Trip Cards */}
      {trips.map((trip) => (
        <TripSummaryCard
          key={trip.tripId}
          trip={trip}
          onEdit={() => handleEdit(trip)}
          onDelete={() => confirmDelete(trip)}
        />
      ))}

      {/* Create Trip Modal */}
      <FormModal<TripViewModel>
        open={createOpen}
        title="Add New Trip"
        initialValues={{
          title: "",
          description: "",
          startDate: new Date(),
          endDate: new Date(),
          userID: 1, // Replace with actual user ID
        }}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreateSubmit}
      />

      {/* Edit Trip Modal */}
      <FormModal<TripViewModel>
        open={editOpen}
        title="Edit Trip"
        initialValues={selectedTrip ?? {}}
        onClose={() => setEditOpen(false)}
        onSubmit={handleEditSubmit}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete the trip "{tripToDelete?.title}"?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      <Fab
        color="primary"
        aria-label="add"
        sx={{
          position: "fixed",
          bottom: 32,
          right: 32,
          zIndex: 1000,
        }}
        onClick={() => setCreateOpen(true)}
      >
        <AddIcon />
      </Fab>
    </Container>
  );
};

export default TripsPage;