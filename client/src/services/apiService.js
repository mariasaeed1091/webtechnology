import api from "./api";

// Auth Services
export const authService = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  register: (username, email, password, confirmPassword) =>
    api.post("/auth/register", { username, email, password, confirmPassword }),
  getCurrentUser: () => api.get("/auth/me"),
  refreshToken: (refreshToken) =>
    api.post("/auth/refresh-token", { refreshToken }),
};

// Customer Services
export const customerService = {
  getAll: (search) => api.get("/customers", { params: { search } }),
  getById: (id) => api.get(`/customers/${id}`),
  create: (data) => api.post("/customers", data),
  update: (id, data) => api.put(`/customers/${id}`, data),
  delete: (id) => api.delete(`/customers/${id}`),
};

// Repair Request Services
export const repairService = {
  getAll: (filters) => api.get("/repairs", { params: filters }),
  getById: (id) => api.get(`/repairs/${id}`),
  create: (data) => api.post("/repairs", data),
  update: (id, data) => api.put(`/repairs/${id}`, data),
  delete: (id) => api.delete(`/repairs/${id}`),
  getDashboardStats: () => api.get("/repairs/stats/dashboard"),
};

// Service Record Services
export const serviceService = {
  getAll: (filters) => api.get("/services", { params: filters }),
  getById: (id) => api.get(`/services/${id}`),
  create: (data) => api.post("/services", data),
  update: (id, data) => api.put(`/services/${id}`, data),
  delete: (id) => api.delete(`/services/${id}`),
  getCustomerHistory: (customerId) =>
    api.get(`/services/customer/${customerId}`),
};
