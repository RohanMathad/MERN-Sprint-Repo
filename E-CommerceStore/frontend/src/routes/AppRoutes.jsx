import { createBrowserRouter,Navigate } from 'react-router-dom'
import GUARDS, {getStoredUser} from "./Guards.js";

import { Login } from '../features/auth/pages/Login.jsx'
import {Register} from "../features/auth/pages/Registration.jsx";
import DashboardLayout from '../components/layout/DashboardLayout.jsx'

import Shop from "../features/dashboard/pages/customer-pages/Shop.jsx"
import Cart from '../features/dashboard/pages/customer-pages/Cart.jsx'
import Bills from "../features/dashboard/pages/common-pages/Bills.jsx"
import Products from '../features/dashboard/pages/admin-pages/Products.jsx'

const ProtectedRoute= ({element : Component,guards, to = '/login'}) => {
  if(!guards.every((guard) => guard())){
    return <Navigate to={to} replace />;
  }
  return <Component />
};

const DashboardIndex =() => {
  const user =getStoredUser()

  if(user?.role === 'admin'){
    return <Navigate to="/dashboard/products" replace />;
  }

  return <Navigate to='/dashboard/shop' replace />
}

const router= createBrowserRouter([
  {
    path : '/',
    element: <Navigate to="/login" replace />
  },
  {
    path: "/login",
    element : <Login />,
  },
  {
    path : '/register',
    element: <Register />
  },
  {
    path: '/dashboard',
    element : (
      <ProtectedRoute
        element={DashboardLayout}
        guards={[GUARDS.isUserLoggedIn]}
        to="/login"
      />
    ),
    children : [
      {
        index: true,
        element : <DashboardIndex />
      },
      {
        path : 'shop',
        element: (
          <ProtectedRoute
            element={Shop}
            guards={[GUARDS.hasGrantedAccess(['user'])]}
            to="/dashboard"
          />
        ),
      },
      {
        path: "cart",
        element : (
          <ProtectedRoute
            element={Cart}
            guards={[GUARDS.hasGrantedAccess(["user"])]}
            to='/dashboard'
          />
        )
      },
      {
        path : 'products',
        element: (
          <ProtectedRoute
            element={Products}
            guards={[GUARDS.hasGrantedAccess(['admin'])]}
            to="/dashboard"
          />
        ),
      },
      {
        path: 'bills',
        element : (
          <ProtectedRoute
            element={Bills}
            guards={[GUARDS.hasGrantedAccess(['admin', "user"])]}
            to="/dashboard"
          />
        )
      }
    ]
  },
  {
    path : '*',
    element: <Navigate to="/login" replace />
  }
]);

export default router;