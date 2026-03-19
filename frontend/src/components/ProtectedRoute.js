import React from 'react';
import { BrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../services/authContext';
import { Navigation } from './Navigation';

const ProtectedLayout = () => (
  <>
    <Navigation />
    <Outlet />
  </>
);

const ProtectedRoute = ({ children }) => {
  const { token, isLoading } = useAuth();

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  if (!token) {
    return <Navigate to="/login" />;
  }

  return children;
};

export { ProtectedLayout, ProtectedRoute };
