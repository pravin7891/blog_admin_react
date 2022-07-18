import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from 'react-redux'

const  PrivateRoute = ({ element: Component , ...rest }) => {

    const { isAuthenticated } = useSelector(state => state.auth);
    console.log(`INSIDE PRIVATEROUTE`, isAuthenticated);
    return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
  }

  export default PrivateRoute;
