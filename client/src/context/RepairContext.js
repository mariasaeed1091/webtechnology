import React, { createContext, useContext, useState, useCallback } from "react";
import { repairService } from "../services/apiService";

const RepairContext = createContext(null);

export const RepairProvider = ({ children }) => {
  const [repairs, setRepairs] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await repairService.getAll(filters);
      setRepairs(response.data);
      return response.data;
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to fetch repairs";
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await repairService.getById(id);
      return response.data;
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to fetch repair";
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async (data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await repairService.create(data);
      const newRepair = response.data.repairRequest;
      setRepairs((prev) => [newRepair, ...prev]);
      return newRepair;
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to create repair";
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const update = useCallback(async (id, data) => {
    setLoading(true);
    setError(null);
    try {
      const response = await repairService.update(id, data);
      const updatedRepair = response.data.repairRequest;
      setRepairs((prev) => prev.map((r) => (r._id === id ? updatedRepair : r)));
      return updatedRepair;
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to update repair";
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteRepair = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await repairService.delete(id);
      setRepairs((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to delete repair";
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await repairService.getDashboardStats();
      setStats(response.data);
      return response.data;
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to fetch stats";
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <RepairContext.Provider
      value={{
        repairs,
        stats,
        loading,
        error,
        fetchAll,
        getById,
        create,
        update,
        deleteRepair,
        fetchStats,
      }}
    >
      {children}
    </RepairContext.Provider>
  );
};

export const useRepair = () => {
  const context = useContext(RepairContext);
  if (!context) {
    throw new Error("useRepair must be used within RepairProvider");
  }
  return context;
};
