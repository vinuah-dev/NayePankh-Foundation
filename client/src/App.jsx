import { Routes, Route } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout.jsx";
import DashboardLayout from "./layouts/DashboardLayout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Home from "./pages/public/Home.jsx";
import About from "./pages/public/About.jsx";
import Events from "./pages/public/Events.jsx";
import Campaigns from "./pages/public/Campaigns.jsx";
import Contact from "./pages/public/Contact.jsx";
import VolunteerRegister from "./pages/public/VolunteerRegister.jsx";
import NotFound from "./pages/public/NotFound.jsx";

import Login from "./pages/auth/Login.jsx";
import Signup from "./pages/auth/Signup.jsx";

import VolunteerDashboard from "./pages/volunteer/Dashboard.jsx";
import BrowseEvents from "./pages/volunteer/BrowseEvents.jsx";
import VolunteerProfile from "./pages/volunteer/Profile.jsx";
import MyEvents from "./pages/volunteer/MyEvents.jsx";
import Certificates from "./pages/volunteer/Certificates.jsx";
import Donations from "./pages/volunteer/Donations.jsx";

import AdminDashboard from "./pages/admin/Dashboard.jsx";
import AdminVolunteers from "./pages/admin/Volunteers.jsx";
import AdminEvents from "./pages/admin/Events.jsx";
import AdminCampaigns from "./pages/admin/Campaigns.jsx";
import AdminAnalytics from "./pages/admin/Analytics.jsx";
import AITools from "./pages/admin/AITools.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/register" element={<VolunteerRegister />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<ProtectedRoute role="volunteer"><DashboardLayout role="volunteer" /></ProtectedRoute>}>
        <Route path="/volunteer" element={<VolunteerDashboard />} />
        <Route path="/volunteer/browse" element={<BrowseEvents />} />
        <Route path="/volunteer/profile" element={<VolunteerProfile />} />
        <Route path="/volunteer/events" element={<MyEvents />} />
        <Route path="/volunteer/certificates" element={<Certificates />} />
        <Route path="/volunteer/donations" element={<Donations />} />
      </Route>

      <Route element={<ProtectedRoute role="admin"><DashboardLayout role="admin" /></ProtectedRoute>}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/volunteers" element={<AdminVolunteers />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/campaigns" element={<AdminCampaigns />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
        <Route path="/admin/ai-tools" element={<AITools />} />
      </Route>
    </Routes>
  );
}
