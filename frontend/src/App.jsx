import { useEffect } from "react";
import {
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from "react-router-dom";
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import IssueDetail from "@/pages/IssueDetail";
import Profile from "@/pages/Profile";
import Portfolio from "@/pages/Portfolio";
import Inbox from "@/pages/Inbox";
import PublicProfile from "@/pages/PublicProfile";
import NotFound from "@/pages/NotFound";

// React Router keeps the old scroll position when the page changes,
// so go back to the top ourselves (except on browser back/forward).
function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/issues/:id" element={<IssueDetail />} />
        <Route path="/dashboard/profile" element={<Profile />} />
        <Route path="/dashboard/portfolio" element={<Portfolio />} />
        <Route path="/dashboard/inbox" element={<Inbox />} />
        <Route path="/profile/:username" element={<PublicProfile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
