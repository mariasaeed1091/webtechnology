import React, { useState, useEffect } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Typography,
} from "@mui/material";
import { serviceService } from "../services/apiService";
import { formatDate, formatCurrency } from "../utils/helpers";

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const response = await serviceService.getAll({});
      setServices(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch services");
    } finally {
      setLoading(false);
    }
  };

  const filteredServices = services.filter(
    (service) =>
      service.customerId?.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      service.invoiceNumber?.includes(searchTerm)
  );

  const totalRevenue = filteredServices.reduce(
    (sum, service) => sum + service.totalCost,
    0
  );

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
      <h1>Service History</h1>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Card sx={{ mb: 3, backgroundColor: "#4caf50", color: "white" }}>
        <CardContent>
          <Typography>Total Revenue</Typography>
          <Typography variant="h4" sx={{ fontWeight: "bold" }}>
            {formatCurrency(totalRevenue)}
          </Typography>
        </CardContent>
      </Card>

      <TextField
        fullWidth
        placeholder="Search by customer name or invoice number..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ mb: 2 }}
      />

      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell>Invoice Number</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Device</TableCell>
              <TableCell>Service Date</TableCell>
              <TableCell>Labor Cost</TableCell>
              <TableCell>Total Cost</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredServices.map((service) => (
              <TableRow key={service._id}>
                <TableCell>{service.invoiceNumber}</TableCell>
                <TableCell>{service.customerId?.name}</TableCell>
                <TableCell>{service.repairRequestId?.deviceType}</TableCell>
                <TableCell>{formatDate(service.serviceDate)}</TableCell>
                <TableCell>{formatCurrency(service.laborCost)}</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>
                  {formatCurrency(service.totalCost)}
                </TableCell>
                <TableCell>{service.paymentStatus}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {filteredServices.length === 0 && (
        <Box sx={{ textAlign: "center", py: 4 }}>
          <p>No service records found</p>
        </Box>
      )}
    </Box>
  );
};

export default Services;
