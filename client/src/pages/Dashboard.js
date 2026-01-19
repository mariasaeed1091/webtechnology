import React, { useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useRepair } from "../context/RepairContext";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const { stats, loading, error, fetchStats } = useRepair();
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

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
    <Box
      sx={{
        p: { xs: 2, sm: 3 },
        backgroundColor: "#f5f7fa",
        minHeight: "calc(100vh - 64px)",
      }}
    >
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          gap: { xs: 2, sm: 0 },
          mb: 4,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: "bold",
              color: "#333",
              fontSize: { xs: "1.5rem", sm: "2rem" },
              mb: 0.5,
            }}
          >
            📊 Dashboard
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#666", fontSize: "0.9rem" }}
          >
            Welcome back! Here's your repair shop overview.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate("/repairs")}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          New Repair
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: "8px" }}>
          {error}
        </Alert>
      )}

      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              backgroundColor: "#f39c12",
              boxShadow: "0 4px 12px rgba(243,156,18,0.2)",
            }}
          >
            <CardContent>
              <Typography
                color="white"
                gutterBottom
                sx={{ fontSize: "0.9rem", opacity: 0.9 }}
              >
                Pending Repairs
              </Typography>
              <Typography
                variant="h4"
                sx={{ fontWeight: "bold", color: "white", mt: 1 }}
              >
                {stats?.pending || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              backgroundColor: "#3498db",
              boxShadow: "0 4px 12px rgba(52,152,219,0.2)",
            }}
          >
            <CardContent>
              <Typography
                color="white"
                gutterBottom
                sx={{ fontSize: "0.9rem", opacity: 0.9 }}
              >
                In Progress
              </Typography>
              <Typography
                variant="h4"
                sx={{ fontWeight: "bold", color: "white", mt: 1 }}
              >
                {stats?.inProgress || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              backgroundColor: "#27ae60",
              boxShadow: "0 4px 12px rgba(39,174,96,0.2)",
            }}
          >
            <CardContent>
              <Typography
                color="white"
                gutterBottom
                sx={{ fontSize: "0.9rem", opacity: 0.9 }}
              >
                Completed
              </Typography>
              <Typography
                variant="h4"
                sx={{ fontWeight: "bold", color: "white", mt: 1 }}
              >
                {stats?.completed || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card
            sx={{
              backgroundColor: "#9b59b6",
              boxShadow: "0 4px 12px rgba(155,89,182,0.2)",
            }}
          >
            <CardContent>
              <Typography
                color="white"
                gutterBottom
                sx={{ fontSize: "0.9rem", opacity: 0.9 }}
              >
                Delivered
              </Typography>
              <Typography
                variant="h5"
                sx={{ fontWeight: "bold", color: "white" }}
              >
                {stats?.delivered || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Customers
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                {stats?.totalCustomers || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Repairs
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                {stats?.total || 0}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Button
                  variant="contained"
                  startIcon={<AddIcon />}
                  onClick={() => navigate("/customers?action=add")}
                  fullWidth
                >
                  Add New Customer
                </Button>
                <Button
                  variant="contained"
                  color="success"
                  startIcon={<AddIcon />}
                  onClick={() => navigate("/repairs?action=add")}
                  fullWidth
                >
                  Create Repair Request
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Navigation
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Button
                  variant="outlined"
                  onClick={() => navigate("/customers")}
                  fullWidth
                >
                  View All Customers
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => navigate("/repairs")}
                  fullWidth
                >
                  View All Repairs
                </Button>
                <Button
                  variant="outlined"
                  onClick={() => navigate("/services")}
                  fullWidth
                >
                  View Service History
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
