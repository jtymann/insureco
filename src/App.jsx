import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Loading } from "@carbon/react";
import Layout from "./components/Layout";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import SignUpConfirmationPage from "./pages/SignUpConfirmationPage";
import DashboardHome from "./pages/DashboardHome";
import AboutPage from "./pages/AboutPage";
import ThemePreviewPage from "./pages/ThemePreviewPage";
import ProgressIndicatorPreview from "./pages/ProgressIndicatorPreview";
import BusinessComingSoon from "./pages/business/BusinessComingSoon";
import BusinessDashboard from "./pages/business/BusinessDashboard";
import PropertiesPage from "./pages/business/PropertiesPage";
import PropertyDetailPage from "./pages/business/PropertyDetailPage";
import AddPropertyPage from "./pages/business/AddPropertyPage";
import FleetPage from "./pages/business/FleetPage";
import VehicleDetailPage from "./pages/business/VehicleDetailPage";
import AddVehiclePage from "./pages/business/AddVehiclePage";
import FileClaimPage from "./pages/business/FileClaimPage";
import MakePaymentPage from "./pages/business/MakePaymentPage";
import MapPage from "./pages/business/MapPage";
import FinancialDashboard1 from "./pages/FinancialDashboard1";
import FinancialDashboard2 from "./pages/FinancialDashboard2";
import FinancialDashboard3 from "./pages/FinancialDashboard3";
import FinancialDashboardOptions from "./pages/FinancialDashboardOptions";
import BuilderPage from "./pages/BuilderPage";
import ComponentGalleryPage from "./pages/ComponentGalleryPage";

const PoliciesPage = lazy(() => import("./pages/PoliciesPage"));
const ClaimsPage = lazy(() => import("./pages/ClaimsPage"));
const DocumentsPage = lazy(() => import("./pages/DocumentsPage"));
const BillingPage = lazy(() => import("./pages/BillingPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const HelpPage = lazy(() => import("./pages/HelpPage"));

function PageFallback() {
  return <Loading withOverlay={false} description="Loading page" />;
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<BuilderPage />} />
        <Route path="/static" element={<LandingPage />} />
        <Route path="/gallery" element={<ComponentGalleryPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/signup/confirmation" element={<SignUpConfirmationPage />} />
        <Route path="/dashboard" element={<DashboardHome />} />
        <Route path="/financial-dashboards" element={<FinancialDashboardOptions />} />
        <Route path="/financial-dashboard-1" element={<FinancialDashboard1 />} />
        <Route path="/financial-dashboard-2" element={<FinancialDashboard2 />} />
        <Route path="/financial-dashboard-3" element={<FinancialDashboard3 />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/policies" element={<PoliciesPage />} />
        <Route path="/claims" element={<ClaimsPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/billing" element={<BillingPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/theme-preview" element={<ThemePreviewPage />} />
        <Route path="/progress-preview" element={<ProgressIndicatorPreview />} />

        {/* Business Routes */}
        <Route path="/business" element={<Navigate to="/business/dashboard" replace />} />
        <Route path="/business/dashboard" element={<BusinessDashboard />} />
        <Route path="/business/properties" element={<PropertiesPage />} />
        <Route path="/business/properties/add" element={<AddPropertyPage />} />
        <Route path="/business/properties/:propertyId" element={<PropertyDetailPage />} />
        <Route path="/business/fleet" element={<FleetPage />} />
        <Route path="/business/fleet/add" element={<AddVehiclePage />} />
        <Route path="/business/fleet/:vehicleId" element={<VehicleDetailPage />} />
        <Route path="/business/map" element={<MapPage />} />
        <Route path="/business/claims" element={<BusinessComingSoon />} />
        <Route path="/business/payments" element={<BusinessComingSoon />} />
        <Route path="/business/file-claim" element={<FileClaimPage />} />
        <Route path="/business/make-payment" element={<MakePaymentPage />} />

        {/* Builder.io CMS catch-all — matches any URL not handled above */}
        <Route path="*" element={<BuilderPage />} />
      </Routes>
      </Suspense>
    </Layout>
  );
}
