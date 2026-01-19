export const validateEmail = (email) => {
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\w{2,3})+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[0-9+()\s-]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, "").length >= 10;
};

export const formatDate = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatDateTime = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleString("en-US");
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

export const getStatusColor = (status) => {
  const colors = {
    pending: "#ff9800",
    "in-progress": "#2196f3",
    completed: "#4caf50",
    delivered: "#9c27b0",
  };
  return colors[status] || "#757575";
};

export const getStatusLabel = (status) => {
  const labels = {
    pending: "Pending",
    "in-progress": "In Progress",
    completed: "Completed",
    delivered: "Delivered",
  };
  return labels[status] || status;
};

export const getPriorityColor = (priority) => {
  const colors = {
    low: "#4caf50",
    medium: "#ff9800",
    high: "#f44336",
  };
  return colors[priority] || "#757575";
};
