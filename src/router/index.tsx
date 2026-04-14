import { createBrowserRouter, Navigate } from 'react-router-dom';
import Callback from '../pages/Callback';
import SsoLogout from '../pages/SsoLogout';
import Home from '../pages/Home';
import Login from '../pages/Login';
import TransactionReports from '../pages/TransactionReports';
import QrDetails from '../pages/QrDetails';
import LanguageUpdate from '../pages/LanguageUpdate';
import PrivateRoute from './PrivateRoute';
import AppLayout from '../layouts/AppLayout';

export const router = createBrowserRouter([
  { path: '/login',      element: <Login /> },
  { path: '/callback',   element: <Callback /> },
  { path: '/sso/logout', element: <SsoLogout /> },
  {
    element: (
      <PrivateRoute>
        <AppLayout />
      </PrivateRoute>
    ),
    children: [
      { path: '/',             element: <Home /> },
      { path: '/transactions', element: <TransactionReports /> },
      { path: '/qr',           element: <QrDetails /> },
      { path: '/language',     element: <LanguageUpdate /> },
    ],
  },
  { path: '*', element: <Navigate to='/' replace /> },
]);
