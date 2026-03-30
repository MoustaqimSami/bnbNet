// App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import ProtectedRouteAdmin from "./components/ProtectedRouteAdmin.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
import PublicRouteAdmin from "./components/PublicRouteAdmin.jsx";

import SignUp from "./(auth)/signup.jsx";
import Login from "./(auth)/login.jsx";

import Layout from "./components/Layout/Layout.jsx";
import AuthLayout from "./components/Layout/AuthLayout.jsx";
import AdminLayout from "./components/Layout/AdminLayout.jsx";

import Home from "./(guest)/Home/home.jsx";
import Favourites from "./(guest)/Favourites/Favourites.jsx";
import MyBookings from "./(guest)/MyBookings/MyBookings.jsx";
import PaymentPage from "./(guest)/PaymentPage/PaymentPage.jsx";
import ListingDetailsPage from "./(guest)/ListingDetails.jsx";

import SupportInfoPage from "./(footerPages)/SupportInfoPage.jsx";

import MyPropertis from "./(host)/myproperties.jsx";
import AddListing from "./(host)/addlisting.jsx";
import HostProfile from "./(host)/hostProfile.jsx";
import ProfileSettings from "./(host)/profileSettings.jsx";

import AdminLogin from "./(admin)/AdminLogin.jsx";
import AdminDashboard from "./(admin)/AdminDashboard.jsx";
import AdminListings from "./(admin)/AdminListings.jsx";
import AdminBookings from "./(admin)/AdminBooking/AdminBookings.jsx";
import AdminUsers from "./(admin)/AdminUsers/AdminUsers.jsx";
import AdminReports from "./(admin)/AdminReports/AdminReports.jsx";

export default function App() {
  return (
    <Routes>
      {/* Redirect root */}
      <Route path="/" element={<Navigate to="/home" replace />} />

      {/* Public auth routes with NO LAYOUT */}
      <Route
        element={
          <PublicRoute>
            <AuthLayout />
          </PublicRoute>
        }
      >
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Route>

      <Route
        element={
          <PublicRouteAdmin>
            <AuthLayout />
          </PublicRouteAdmin>
        }
      >
        <Route path="/admin/login" element={<AdminLogin />} />
      </Route>

      {/* Admin protected area */}
      <Route
        element={
          <ProtectedRouteAdmin>
            <AdminLayout />
          </ProtectedRouteAdmin>
        }
      >
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/listings" element={<AdminListings />} />
        <Route path="/admin/bookings" element={<AdminBookings />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/reports" element={<AdminReports />} />
      </Route>

      {/* PUBLIC ROUTES */}
      <Route element={<Layout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/listings/:id" element={<ListingDetailsPage />} />
        <Route path="/hostprofile/:id" element={<HostProfile />} />
        <Route path="/support" element={<SupportInfoPage />} />
      </Route>

      {/* PROTECTED USER ROUTES */}
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/mybookings" element={<MyBookings />} />
        <Route path="/payment/:id" element={<PaymentPage />} />
        <Route path="/myproperties" element={<MyPropertis />} />
        <Route path="/handleListing/:id" element={<AddListing />} />
        <Route path="/profilesettings" element={<ProfileSettings />} />
      </Route>
    </Routes>
  );
}
