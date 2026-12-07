import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import CONSTANTS from '../../../constants';
import Spinner from '../../Spinner/Spinner';


const homeByRole = (role) =>
  role === CONSTANTS.MODERATOR ? '/offersReview' : '/';

const hasToken = () => {
  const token = localStorage.getItem(CONSTANTS.ACCESS_TOKEN);
  return !!token && token !== 'null' && token !== 'undefined';
};


const PrivateRoute = ({ allowedRoles }) => {
  const { data, isFetching, error } = useSelector((state) => state.userStore);
  const needsFetch = !data && !error && hasToken();

  if (isFetching || needsFetch) {
    return <Spinner />;
  }

  if (!data) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(data.role)) {
    return <Navigate to={homeByRole(data.role)} replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
