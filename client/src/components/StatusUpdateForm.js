import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  MenuItem,
} from "@mui/material";

const StatusUpdateForm = ({
  open,
  onClose,
  onSubmit,
  currentStatus,
  currentNotes,
}) => {
  const [formData, setFormData] = React.useState({
    status: currentStatus || "pending",
    technicianNotes: currentNotes || "",
    actualCost: "",
  });

  React.useEffect(() => {
    setFormData({
      status: currentStatus || "pending",
      technicianNotes: currentNotes || "",
      actualCost: "",
    });
  }, [currentStatus, currentNotes, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSubmit(formData);
      onClose();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Update Repair Status</DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <TextField
            select
            fullWidth
            label="Status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="in-progress">In Progress</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
            <MenuItem value="delivered">Delivered</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Technician Notes"
            name="technicianNotes"
            multiline
            rows={3}
            value={formData.technicianNotes}
            onChange={handleChange}
          />
          <TextField
            fullWidth
            label="Actual Cost"
            name="actualCost"
            type="number"
            value={formData.actualCost}
            onChange={handleChange}
            inputProps={{ step: "0.01" }}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">
          Update
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default StatusUpdateForm;
