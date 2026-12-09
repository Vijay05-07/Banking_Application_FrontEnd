import axios from "axios";
import { lazy, Suspense, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { useDispatch } from "react-redux";
import "./App.css";
import Home from "./pages/public/Home";
import Login from "./pages/auth/login/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import Register from "./pages/auth/register/Register";
import DashboardLayout from "./components/dashboardLayout/DashboardLayout";
import { authCheckCompleted, setAuthenticated } from "./store/authSlice";
import { authService } from "./services/authservice";
import tokenManager from "./services/tokenManager";
import type { AppDispatch } from "./store/store";
import NotificationPage from "./pages/customer/notifications/NotificationsPage";
import TransfersPage from "./pages/customer/transfers/TransfersPage";

const Dashboard = lazy(() => import("./pages/customer/dashboard/Dashboard"));
const AccountsPage = lazy(
  () => import("./pages/customer/accountsPage/AccountsPage"),
);
const AccountDetailsPage = lazy(
  () => import("./pages/customer/accountsPage/AccountDetailsPage"),
);

function App() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    let active = true;
    const sessionVersion = tokenManager.getSessionVersion();

    const restoreAuth = async () => {
      try {
        await authService.restoreSession();

        if (active) {
          dispatch(setAuthenticated(true));
        }
      } catch (error: unknown) {
        if (tokenManager.getSessionVersion() === sessionVersion) {
          tokenManager.clearTokens();

          if (active) {
            dispatch(setAuthenticated(false));
          }

          const isExpectedUnauthenticated =
            axios.isAxiosError(error) &&
            (error.response?.status === 401 || error.response?.status === 403);

          if (!isExpectedUnauthenticated) {
            console.error(
              "Unable to restore the authentication session:",
              error,
            );
          }
        }
      } finally {
        if (active) {
          dispatch(authCheckCompleted());
        }
      }
    };

    void restoreAuth();

    return () => {
      active = false;
    };
  }, [dispatch]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route
              path="/dashboard"
              element={
                <Suspense
                  fallback={<div role="status">Loading dashboard...</div>}
                >
                  <Dashboard />
                </Suspense>
              }
            />
            <Route
              path="/accounts"
              element={
                <Suspense
                  fallback={<div role="status">Loading accounts...</div>}
                >
                  <AccountsPage />
                </Suspense>
              }
            />
            <Route
              path="/accounts/:accountNumber"
              element={
                <Suspense
                  fallback={<div role="status">Loading account details...</div>}
                >
                  <AccountDetailsPage />
                </Suspense>
              }
            />
            <Route
              path="/notifications"
              element={
                <Suspense
                  fallback={<div role="status">Loading notifications...</div>}
                >
                  <NotificationPage />
                </Suspense>
              }
            />
            <Route
              path="/transfers"
              element={
                <Suspense
                  fallback={<div role="status">Loading transfers...</div>}
                >
                  <TransfersPage />
                </Suspense>
              }
            />
          </Route>
        </Route>
      </Routes>
    </>
  );
}

export default App;
