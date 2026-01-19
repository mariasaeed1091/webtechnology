import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Chip,
  Alert,
  CircularProgress,
  MenuItem,
} from "@mui/material";
import { useRepair } from "../context/RepairContext";
import { useCustomer } from "../context/CustomerContext";
import RepairRequestForm from "../components/RepairRequestForm";
import StatusUpdateForm from "../components/StatusUpdateForm";
import { getStatusColor, getStatusLabel, formatDate } from "../utils/helpers";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

const RepairRequests = () => {
  const { repairs, loading, error, fetchAll, create, update, deleteRepair } =
    useRepair();
  const { fetchAll: fetchCustomers } = useCustomer();
  const [formOpen, setFormOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [selectedRepair, setSelectedRepair] = useState(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchCustomers();
    fetchAll();
  }, [fetchCustomers, fetchAll]);

  const filteredRepairs = statusFilter
    ? repairs.filter((r) => r.status === statusFilter)
    : repairs;

  const handleAddClick = () => {
    setSelectedRepair(null);
    setFormOpen(true);
  };

  const handleStatusClick = (repair) => {
    setSelectedRepair(repair);
    setStatusOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    if (selectedRepair) {
      await update(selectedRepair._id, formData);
    } else {
      await create(formData);
    }
  };

  const handleStatusSubmit = async (formData) => {
    await update(selectedRepair._id, formData);
  };

  const handleDelete = async () => {
    if (deleteConfirm) {
      await deleteRepair(deleteConfirm._id);
      setDeleteConfirm(null);
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "80vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <h1>Repair Requests</h1>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddClick}
        >
          New Repair
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
        <TextField
          select
          label="Filter by Status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">All Status</MenuItem>
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="in-progress">In Progress</MenuItem>
          <MenuItem value="completed">Completed</MenuItem>
          <MenuItem value="delivered">Delivered</MenuItem>
        </TextField>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Device</TableCell>
              <TableCell>Issue</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Date Received</TableCell>
              <TableCell>Expected Completion</TableCell>
              <TableCell align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRepairs.map((repair) => (
              <TableRow key={repair._id}>
                <TableCell>{repair._id.slice(-6)}</TableCell>
                <TableCell>{repair.customerId?.name}</TableCell>
                <TableCell>{repair.deviceType}</TableCell>
                <TableCell
                  sx={{
                    maxWidth: 200,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {repair.issueDescription}
                </TableCell>
                <TableCell>
                  <Chip
                    label={getStatusLabel(repair.status)}
                    sx={{
                      backgroundColor: getStatusColor(repair.status),
                      color: "white",
                    }}
                  />
                </TableCell>
                <TableCell>{formatDate(repair.dateReceived)}</TableCell>
                <TableCell>
                  {formatDate(repair.expectedCompletionDate)}
                </TableCell>
                <TableCell align="center">
                  <IconButton
                    size="small"
                    onClick={() => handleStatusClick(repair)}
                    color="primary"
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    size="small"
                    onClick={() => setDeleteConfirm(repair)}
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {filteredRepairs.length === 0 && (
        <Box sx={{ textAlign: "center", py: 4 }}>
          <p>No repairs found</p>
        </Box>
      )}

      <RepairRequestForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
        initialData={selectedRepair}
      />

      <StatusUpdateForm
        open={statusOpen}
        onClose={() => setStatusOpen(false)}
        onSubmit={handleStatusSubmit}
        currentStatus={selectedRepair?.status}
        currentNotes={selectedRepair?.technicianNotes}
      />

      <Dialog open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this repair request?
        </DialogContent>
        <Box sx={{ display: "flex", gap: 1, p: 2 }}>
          <Button onClick={() => setDeleteConfirm(null)}>Cancel</Button>
          <Button onClick={handleDelete} variant="contained" color="error">
            Delete
          </Button>
        </Box>
      </Dialog>
    </Box>
  );
};

export default RepairRequests;
