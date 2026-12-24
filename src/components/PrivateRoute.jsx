import React from 'react'
import { useSelector } from 'react-redux'
import LoginPage from '../pages/LoginPage';
import { Navigate, Outlet } from 'react-router';

const PrivateRoute = () => {
  const token = useSelector(state => state.auth.token);
  
  if (!token) {
    return <Navigate to="/login"  />
  }
  
  return (
    <Outlet />
  )
}

export default PrivateRoute