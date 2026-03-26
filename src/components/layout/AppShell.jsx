import React from "react";
import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const drawerWidth = 260;

export default function AppShell({
  user,
  children,
  activePage = "Dashboard",
  onNavigate,
  onLogout,
  pageTitle = "Dashboard",
}) {
  return (
    <Box
      sx={{
        display: "flex",
        width: "100vw",
        minHeight: "100vh",
        overflowX: "hidden",
        backgroundColor: "#f5f7fb",
      }}
    >
      <Sidebar activePage={activePage} onNavigate={onNavigate} onLogout={onLogout} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          px: 0,
          py: { xs: 2, md: 4 },
          width: { xs: "100%", md: `calc(100vw - ${drawerWidth}px)` },
          display: "block",
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "100%",
          }}
        >
          <Box
            sx={{
              bgcolor: "white",
              borderRadius: 3,
              boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
              px: { xs: 2, md: 3 },
              py: { xs: 2, md: 3 },
            }}
          >
            <Topbar user={user} pageTitle={pageTitle} />
            <Box sx={{ mt: { xs: 2, md: 3 } }}>{children}</Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

