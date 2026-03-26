import React from "react";
import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Toolbar,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Badge,
} from "@mui/material";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";

export default function Topbar({ user, pageTitle = "Dashboard" }) {
  const initial =
    user?.user_metadata?.full_name?.charAt(0) ||
    user?.email?.charAt(0) ||
    "?";
  const displayName = user?.user_metadata?.full_name || "Rahul Agar";
  const isFollowUps = pageTitle === "Follow-Ups";
  const isReviews = pageTitle === "Reviews";

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "white",
        color: "#111827",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "none",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          minHeight: "70px",
          px: 4,
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        {isFollowUps ? (
          <>
            <IconButton size="small" sx={{ color: "#6b7280" }}>
              <MenuIcon />
            </IconButton>
            <Typography variant="h5" fontWeight={600} sx={{ mr: 2 }}>
              Follow-Ups
            </Typography>
            <TextField
              placeholder="Search Follow-Ups..."
              size="small"
              sx={{
                flex: "1 1 200px",
                minWidth: 200,
                maxWidth: 320,
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "#f9fafb",
                  borderRadius: 2,
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: "#9ca3af" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <SearchIcon sx={{ color: "#9ca3af", fontSize: 18 }} />
                  </InputAdornment>
                ),
              }}
            />
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                bgcolor: "#2563eb",
                textTransform: "none",
                fontWeight: 600,
                borderRadius: 2,
              }}
            >
              Add Lead
            </Button>
            <Badge badgeContent={3} color="error">
              <IconButton size="small" sx={{ color: "#6b7280" }}>
                <NotificationsNoneIcon />
              </IconButton>
            </Badge>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: "#2563eb",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {initial.toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1.2 }}>
                  {displayName}
                </Typography>
                <Typography variant="caption" sx={{ color: "#6b7280" }}>
                  Admin
                </Typography>
              </Box>
            </Box>
          </>
        ) : isReviews ? (
          <>
            <IconButton size="small" sx={{ color: "#6b7280" }}>
              <MenuIcon />
            </IconButton>
            <Box sx={{ borderBottom: "2px solid #2563eb", pb: 0.5 }}>
              <Typography variant="h5" fontWeight={600} sx={{ color: "#111827" }}>
                Reviews
              </Typography>
            </Box>
            <Box sx={{ flex: 1 }} />
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{
                bgcolor: "#2563eb",
                textTransform: "none",
                fontWeight: 600,
                borderRadius: 2,
              }}
            >
              Create Post
            </Button>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: "#2563eb",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {initial.toUpperCase()}
              </Avatar>
              <Box>
                <Typography variant="body2" fontWeight={600} sx={{ lineHeight: 1.2 }}>
                  {displayName.length > 9 ? displayName.slice(0, 9) : displayName}
                </Typography>
                <Typography variant="caption" sx={{ color: "#6b7280" }}>
                  Admin
                </Typography>
              </Box>
            </Box>
          </>
        ) : (
          <>
            <Typography variant="h5" fontWeight={600}>
              {pageTitle}
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <IconButton size="small" sx={{ color: "#6b7280" }}>
                {pageTitle === "Leads" ? (
                  <HomeIcon fontSize="small" />
                ) : (
                  <HelpOutlineIcon fontSize="small" />
                )}
              </IconButton>

              <IconButton size="small" sx={{ color: "#6b7280" }}>
                <MailOutlineIcon fontSize="small" />
              </IconButton>

              <IconButton size="small" sx={{ color: "#6b7280" }}>
                <NotificationsNoneIcon fontSize="small" />
              </IconButton>

              <Avatar
                sx={{
                  width: 38,
                  height: 38,
                  bgcolor: "#2563eb",
                  fontSize: 16,
                  fontWeight: 600,
                }}
              >
                {initial.toUpperCase()}
              </Avatar>
            </Box>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}