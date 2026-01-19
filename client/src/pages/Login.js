import React, { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Typography,
  Container,
  InputAdornment,
  Divider,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      // Error is handled by useAuth hook
    }
  };

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          backgroundColor: "#f5f7fa",
          py: 2,
        }}
      >
        <Card
          sx={{
            width: "100%",
            boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            {/* Header Section */}
            <Box sx={{ textAlign: "center", mb: 4 }}>
              <Box
                sx={{
                  fontSize: "3rem",
                  mb: 1.5,
                  display: "inline-block",
                  animation: "bounce 2s infinite",
                  "@keyframes bounce": {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                  },
                }}
              >
                🔧
              </Box>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: "bold",
                  mb: 0.5,
                  color: "#0066cc",
                  fontSize: { xs: "1.8rem", sm: "2.2rem" },
                }}
              >
                TechNotes
              </Typography>
              <Typography
                variant="body1"
                color="textSecondary"
                sx={{ fontSize: "0.95rem" }}
              >
                Repair Shop Management System
              </Typography>
            </Box>

            <Divider sx={{ mb: 3, opacity: 0.5 }} />

            {/* Error Alert */}
            {error && (
              <Alert
                severity="error"
                sx={{
                  mb: 3,
                  borderRadius: "8px",
                  "& .MuiAlert-icon": { mr: 1.5 },
                }}
              >
                {error}
              </Alert>
            )}

            {/* Form Section */}
            <form onSubmit={handleSubmit}>
              <Typography
                variant="caption"
                sx={{
                  display: "block",
                  mb: 1.5,
                  fontWeight: 600,
                  color: "#666",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                Sign In to Your Account
              </Typography>

              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={!!errors.email}
                helperText={errors.email}
                margin="normal"
                variant="outlined"
                size="medium"
                placeholder="admin@example.com"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon sx={{ color: "#0066cc", mr: 1 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: "#f9fafb",
                    "& fieldset": {
                      borderColor: "#e0e0e0",
                    },
                    "&:hover fieldset": {
                      borderColor: "#0066cc",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#0066cc",
                      boxShadow: "0 0 0 3px rgba(0, 102, 204, 0.1)",
                    },
                  },
                  "& .MuiOutlinedInput-input::placeholder": {
                    opacity: 0.7,
                  },
                }}
              />

              <TextField
                fullWidth
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={!!errors.password}
                helperText={errors.password}
                margin="normal"
                variant="outlined"
                size="medium"
                placeholder="••••••••"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: "#0066cc", mr: 1 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    backgroundColor: "#f9fafb",
                    "& fieldset": {
                      borderColor: "#e0e0e0",
                    },
                    "&:hover fieldset": {
                      borderColor: "#0066cc",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#0066cc",
                      boxShadow: "0 0 0 3px rgba(0, 102, 204, 0.1)",
                    },
                  },
                  "& .MuiOutlinedInput-input::placeholder": {
                    opacity: 0.7,
                  },
                }}
              />

              <Button
                fullWidth
                type="submit"
                variant="contained"
                sx={{
                  mt: 3.5,
                  py: 1.4,
                  fontWeight: 700,
                  fontSize: "1rem",
                  backgroundColor: "#0066cc",
                  textTransform: "none",
                  letterSpacing: "0.5px",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "#004499",
                    boxShadow: "0 4px 12px rgba(0, 102, 204, 0.4)",
                    transform: "translateY(-2px)",
                  },
                  "&:active": {
                    transform: "translateY(0)",
                  },
                  "&:disabled": {
                    backgroundColor: "#ccc",
                  },
                }}
                disabled={loading}
              >
                {loading ? (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <CircularProgress size={20} color="inherit" />
                    Signing in...
                  </Box>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            <Divider sx={{ my: 3, opacity: 0.5 }} />
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};

export default Login;
