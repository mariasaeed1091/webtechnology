import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  MenuItem,
  Autocomplete,
} from "@mui/material";
import { useCustomer } from "../context/CustomerContext";

const RepairRequestForm = ({ open, onClose, onSubmit, initialData }) => {
  const { customers, fetchAll } = useCustomer();
  const [formData, setFormData] = useState(
    initialData || {
      customerId: "",
      deviceType: "laptop",
      issueDescription: "",
      expectedCompletionDate: "",
      priority: "medium",
      estimatedCost: "",
    }
  );

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
    fetchAll();
  }, [initialData, open, fetchAll]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.customerId) {
      newErrors.customerId = "Customer is required";
    }

    if (!formData.issueDescription.trim()) {
      newErrors.issueDescription = "Issue description is required";
    }

    if (!formData.expectedCompletionDate) {
      newErrors.expectedCompletionDate = "Expected completion date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCustomerChange = (event, value) => {
    setFormData({
      ...formData,
      customerId: value?._id || "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(formData);
      setFormData({
        customerId: "",
        deviceType: "laptop",
        issueDescription: "",
        expectedCompletionDate: "",
        priority: "medium",
        estimatedCost: "",
      });
      setErrors({});
      onClose();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  const selectedCustomer = customers.find((c) => c._id === formData.customerId);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {initialData ? "Edit Repair Request" : "Create Repair Request"}
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          <Autocomplete
            options={customers}
            getOptionLabel={(option) => `${option.name} - ${option.phone}`}
            value={selectedCustomer || null}
            onChange={handleCustomerChange}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Customer"
                error={!!errors.customerId}
                helperText={errors.customerId}
              />
            )}
          />
          <TextField
            select
            fullWidth
            label="Device Type"
            name="deviceType"
            value={formData.deviceType}
            onChange={handleChange}
          >
            <MenuItem value="laptop">Laptop</MenuItem>
            <MenuItem value="desktop">Desktop</MenuItem>
            <MenuItem value="phone">Phone</MenuItem>
            <MenuItem value="tablet">Tablet</MenuItem>
            <MenuItem value="other">Other</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Issue Description"
            name="issueDescription"
            multiline
            rows={3}
            value={formData.issueDescription}
            onChange={handleChange}
            error={!!errors.issueDescription}
            helperText={errors.issueDescription}
          />
          <TextField
            fullWidth
            label="Expected Completion Date"
            name="expectedCompletionDate"
            type="date"
            value={formData.expectedCompletionDate}
            onChange={handleChange}
            error={!!errors.expectedCompletionDate}
            helperText={errors.expectedCompletionDate}
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            select
            fullWidth
            label="Priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <MenuItem value="low">Low</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="high">High</MenuItem>
          </TextField>
          <TextField
            fullWidth
            label="Estimated Cost"
            name="estimatedCost"
            type="number"
            value={formData.estimatedCost}
            onChange={handleChange}
            inputProps={{ step: "0.01" }}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">
          {initialData ? "Update" : "Create"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RepairRequestForm;
