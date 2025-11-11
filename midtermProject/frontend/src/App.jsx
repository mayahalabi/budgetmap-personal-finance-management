/**
 * BudgetMap App Component
 * -----------------------
 * Defines all routes for BudgetMap.
 */

import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";

// Import pages
import SettingsPage from "./pages/SettingsPage.jsx";
import MenuPage from "./pages/MenuPage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import DashboardPage from "./pages/DashboardPage";
import TransactionPage from "./pages/TransactionPage";
import CategoryPage from "./pages/CategoryPage";
import BudgetPage from "./pages/BudgetsPage"
import GoalPage from "./pages/GoalsPage";
import ReportPage from "./pages/ReportPage"
import AboutUsPage from "./pages/AboutUsPage.jsx";
import NotificationPage from "./pages/NotificationPage.jsx"

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


// Import dashboard navbar
import DashboardNavbar from "./components/dashboard/DashboardNavbar";

import "./App.css";

function App() {
  return (
    <>
      {/* Global toast notifications */}
      <ToastContainer position="top-right" autoClose={2000} />

      <Routes>

        {/* Public routes (login + signup) */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LoginPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/about" element={<AboutUsPage />} />
        </Route>

        {/* Dashboard routes */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard/transactions" element={<TransactionPage />} />
          <Route path="/dashboard/categories" element={<CategoryPage />} />
          <Route path="/dashboard/budgets" element={<BudgetPage />} />
          <Route path="/dashboard/goals" element={<GoalPage />} />
          <Route path="/dashboard/reports" element={<ReportPage />} />
          <Route path="/dashboard/settings" element={<SettingsPage />} />
          <Route path="/dashboard/notifications" element={<NotificationPage />} />
        </Route>
      </Routes>
    </>
  );
}


// Public layout → includes MenuPage
function PublicLayout() {
  return (
    <div className="App">
      <header className="App-header">
        <MenuPage />
      </header>

      <main className="App-main">
        <Outlet /> {/* Shows LoginPage or SignUpPage */}
      </main>

      <footer className="App-footer">
        <p>BudgetMap © 2025 — Educational Project</p>
      </footer>
    </div>
  );
}

// Dashboard layout → hides MenuPage, shows DashboardNavbar
function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <DashboardNavbar />

      <main className="App-main">
        <Outlet /> {/* Shows DashboardPage or subpages */}
      </main>

      <footer className="App-footer">
        <p>BudgetMap © 2025</p>
      </footer>
    </div>
  );
}

export default App;
