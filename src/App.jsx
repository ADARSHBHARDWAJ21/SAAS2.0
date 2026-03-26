import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import LeadsPage from "./pages/LeadsPage";
import FollowUpsPage from "./pages/FollowUpsPage";
import ReviewsPage from "./pages/ReviewsPage";
import GoogleBusinessPage from "./pages/GoogleBusinessPage";
import SettingsPage from "./pages/SettingsPage";
import ReportsPage from "./pages/ReportsPage";
import PostsContentPage from "./pages/PostsContentPage";
import FacebookAuth from "./pages/FacebookAuth";

import AppShell from "./components/layout/AppShell";

import "./index.css";

function App() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState("Leads");

  useEffect(() => {

    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      setUser(data.session?.user ?? null);
      setLoading(false);
    };

    getSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };

  }, []);

  const login = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
    });
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setActivePage("Leads");
  };

  if (loading) {
    return (
      <div style={{ padding: "50px" }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (!user) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#f5f7fb"
        }}
      >
        <h1 style={{ marginBottom: "20px" }}>Lead AI SaaS</h1>

        <button
          onClick={login}
          style={{
            padding: "12px 20px",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          Login with Google
        </button>
      </div>
    );
  }

  const renderPage = () => {
    if (activePage === "Leads") return <LeadsPage />;
    if (activePage === "Follow-Ups") return <FollowUpsPage />;
    if (activePage === "Reviews") return <ReviewsPage />;
    if (activePage === "Google Business") return <GoogleBusinessPage />;
    if (activePage === "Posts & Content") return <PostsContentPage />;
    if (activePage === "Reports") return <ReportsPage />;
    if (activePage === "Settings") return <SettingsPage />;
    return <Dashboard />;
  };

  return (
    <Router>

      <Routes>

        {/* Facebook OAuth redirect */}
        <Route path="/auth/facebook" element={<FacebookAuth />} />

        {/* Main SaaS app */}
        <Route
          path="/*"
          element={
            <AppShell
              user={user}
              activePage={activePage}
              onNavigate={setActivePage}
              onLogout={logout}
              pageTitle={activePage}
            >
              {renderPage()}
            </AppShell>
          }
        />

      </Routes>

    </Router>
  );
}

export default App;