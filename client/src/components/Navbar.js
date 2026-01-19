import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import BuildIcon from "@mui/icons-material/Build";
import HistoryIcon from "@mui/icons-material/History";
import LogoutIcon from "@mui/icons-material/Logout";
import WarningIcon from "@mui/icons-material/Warning";
import { useState } from "react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  const handleLogoutClick = () => {
    setLogoutDialogOpen(true);
  };

  const handleConfirmLogout = () => {
    setLogoutDialogOpen(false);
    logout();
    navigate("/login");
  };

  const handleCancelLogout = () => {
    setLogoutDialogOpen(false);
  };

  if (!user) {
    return null;
  }

  const menuItems = [
    { label: "Dashboard", icon: DashboardIcon, path: "/" },
    { label: "Customers", icon: PeopleIcon, path: "/customers" },
    { label: "Repair Requests", icon: BuildIcon, path: "/repairs" },
    { label: "Service History", icon: HistoryIcon, path: "/services" },
  ];

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          backgroundColor: "#0066cc",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", flex: 1 }}>
            <IconButton
              edge="start"
              color="inherit"
              onClick={() => setDrawerOpen(true)}
              sx={{ mr: 2, display: { xs: "block", sm: "none" } }}
            >
              <MenuIcon />
            </IconButton>
            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                textDecoration: "none",
                color: "white",
                fontWeight: "bold",
                fontSize: "1.5rem",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              🔧 TechNotes
            </Typography>
          </Box>
          <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 0.5 }}>
            {menuItems.map((item) => (
              <Button
                key={item.path}
                color="inherit"
                component={Link}
                to={item.path}
                sx={{
                  textTransform: "none",
                  fontSize: "0.95rem",
                  padding: "6px 16px",
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.15)" },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography
              variant="body2"
              sx={{
                mr: 1,
                display: { xs: "none", sm: "block" },
                fontSize: "0.9rem",
              }}
            >
              {user.username}
            </Typography>
            <Button
              color="inherit"
              onClick={handleLogoutClick}
              startIcon={<LogoutIcon />}
              sx={{
                textTransform: "none",
                fontSize: "0.95rem",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.15)" },
              }}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 280, pt: 2 }}>
          <Typography
            variant="h6"
            sx={{
              px: 2,
              mb: 2,
              fontWeight: "bold",
              color: "#0066cc",
            }}
          >
            Menu
          </Typography>
          <List>
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <ListItem
                  button
                  key={item.path}
                  component={Link}
                  to={item.path}
                  onClick={() => setDrawerOpen(false)}
                  sx={{
                    "&:hover": { backgroundColor: "#f5f7fa" },
                  }}
                >
                  <ListItemIcon sx={{ color: "#0066cc", minWidth: 40 }}>
                    <Icon />
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItem>
              );
            })}
            <ListItem
              button
              onClick={() => {
                setDrawerOpen(false);
                handleLogoutClick();
              }}
              sx={{
                "&:hover": { backgroundColor: "#f5f7fa" },
                borderTop: "1px solid #e0e0e0",
                mt: 1,
              }}
            >
              <ListItemIcon sx={{ color: "#e74c3c", minWidth: 40 }}>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Logout" sx={{ color: "#e74c3c" }} />
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Logout Confirmation Dialog */}
      <Dialog open={logoutDialogOpen} onClose={handleCancelLogout}>
        <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <WarningIcon sx={{ color: "#f39c12" }} />
          Confirm Logout
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ mt: 1 }}>
            Are you sure you want to logout? You'll need to sign in again to
            access your account.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button onClick={handleCancelLogout} variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={handleConfirmLogout}
            variant="contained"
            color="error"
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Navbar;
