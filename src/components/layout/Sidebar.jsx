import React from "react";
import {
  Drawer,
  Toolbar,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  CircularProgress,
  IconButton,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import EventRepeatIcon from "@mui/icons-material/EventRepeat";
import CampaignIcon from "@mui/icons-material/Campaign";
import BusinessIcon from "@mui/icons-material/Business";
import ArticleIcon from "@mui/icons-material/Article";
import RateReviewIcon from "@mui/icons-material/RateReview";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const drawerWidth = 260;

const navItems = [
  { label: "Dashboard", icon: <DashboardIcon /> },
  { label: "Leads", icon: <PeopleIcon /> },
  { label: "Follow-Ups", icon: <EventRepeatIcon /> },
  { label: "Campaigns", icon: <CampaignIcon /> },
  { label: "Google Business", icon: <BusinessIcon /> },
  { label: "Posts & Content", icon: <ArticleIcon /> },
  { label: "Reviews", icon: <RateReviewIcon /> },
  { label: "Reports", icon: <BarChartIcon /> },
  { label: "Settings", icon: <SettingsIcon /> },
];

export default function Sidebar({ activePage = "Dashboard", onNavigate, onLogout }) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: "border-box",
          background:
            "linear-gradient(180deg, #111827 0%, #1f2937 35%, #2563eb 100%)",
          color: "white",
          borderRight: "none",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      <Toolbar sx={{ px: 3 }}>
        <Typography variant="h6" fontWeight="bold">
          Your Logo
        </Typography>
      </Toolbar>

      <Divider sx={{ bgcolor: "rgba(255,255,255,0.18)" }} />

      <List sx={{ mt: 1 }}>
        {navItems.map((item) => {
          const isActive = activePage === item.label;
          return (
          <ListItemButton
            key={item.label}
            onClick={() => onNavigate?.(item.label)}
            sx={{
              mx: 1.5,
              my: 0.25,
              borderRadius: 2,
              position: "relative",
              backgroundColor: isActive
                ? "#2c323b"
                : "transparent",
              "&::before": isActive
                ? {
                    content: '""',
                    position: "absolute",
                    left: 4,
                    top: 6,
                    bottom: 6,
                    width: 3,
                    borderRadius: 999,
                    backgroundColor: "#ffffff",
                  }
                : undefined,
              "&:hover": {
                backgroundColor: isActive ? "#2c323b" : "rgba(255,255,255,0.12)",
              },
            }}
          >
            <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{ fontSize: 14 }}
            />
          </ListItemButton>
          );
        })}
      </List>

      {activePage === "Follow-Ups" && (
        <Box
          sx={{
            mx: 1.5,
            mt: 2,
            p: 2,
            borderRadius: 2,
            bgcolor: "rgba(255,255,255,0.08)",
            position: "relative",
          }}
        >
          <Box sx={{ position: "relative", display: "inline-flex" }}>
            <CircularProgress
              variant="determinate"
              value={100}
              size={72}
              thickness={4}
              sx={{ color: "rgba(255,255,255,0.2)", position: "absolute" }}
            />
            <CircularProgress
              variant="determinate"
              value={70}
              size={72}
              thickness={4}
              sx={{ color: "#60a5fa" }}
            />
            <Box
              sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: "absolute",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography variant="h6" fontWeight={700}>46</Typography>
              <Typography variant="caption" sx={{ opacity: 0.9 }}>This Month</Typography>
              <Typography variant="caption" sx={{ color: "#86efac", fontWeight: 600 }}>+ 22%</Typography>
            </Box>
          </Box>
          <IconButton
            size="small"
            sx={{
              position: "absolute",
              top: 4,
              right: 4,
              color: "rgba(255,255,255,0.8)",
            }}
          >
            <TrendingUpIcon fontSize="small" />
          </IconButton>
        </Box>
      )}

      <Box sx={{ flexGrow: 1 }} />

      <Box sx={{ mt: 1, mb: 2 }}>
        <ListItemButton
          onClick={onLogout}
          sx={{
            mx: 1.5,
            mt: 0.5,
            borderRadius: 2,
            color: "rgba(248,250,252,0.9)",
            "&:hover": { backgroundColor: "rgba(15,23,42,0.6)" },
          }}
        >
          <ListItemIcon sx={{ color: "inherit", minWidth: 40 }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            primaryTypographyProps={{ fontSize: 14 }}
          />
        </ListItemButton>
      </Box>
    </Drawer>
  );
}

