import React, { createContext, useContext, useState, useCallback } from "react";
import { customerService } from "../services/apiService";

const CustomerContext = createContext(null);

export const CustomerProvider = ({ children }) => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async (search = "") => {
    setLoading(true);
    setError(null);
    try {
      const response = await customerService.getAll(search);
      setCustomers(response.data);
      return response.data;
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Failed to fetch customers";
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
      const response = await customerService.getById(id);
      return response.data;
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Failed to fetch customer";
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
      const response = await customerService.create(data);
      const newCustomer = response.data.customer;
      setCustomers((prev) => [newCustomer, ...prev]);
      return newCustomer;
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Failed to create customer";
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
      const response = await customerService.update(id, data);
      const updatedCustomer = response.data.customer;
      setCustomers((prev) =>
        prev.map((c) => (c._id === id ? updatedCustomer : c))
      );
      return updatedCustomer;
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Failed to update customer";
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteCustomer = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      await customerService.delete(id);
      setCustomers((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Failed to delete customer";
      setError(errorMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <CustomerContext.Provider
      value={{
        customers,
        loading,
        error,
        fetchAll,
        getById,
        create,
        update,
        deleteCustomer,
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
};

export const useCustomer = () => {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error("useCustomer must be used within CustomerProvider");
  }
  return context;
};
