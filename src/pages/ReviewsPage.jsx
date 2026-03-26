import React, { useState } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Avatar,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Stack,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import SettingsIcon from "@mui/icons-material/Settings";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const REVIEWS_DATA = [
  {
    name: "Priya Sharma",
    rating: 4.96,
    stars: 5,
    review: "Great experience! The team was very professional. #tentaProf...more",
    source: "Google",
    date: "Apr 3, 2024",
    status: "replied",
  },
  {
    name: "Harish Kapoor",
    rating: 4.33,
    stars: 4,
    review: "Good service overall. Would recommend.",
    source: "Facebook",
    date: "Mar 29, 2024",
    status: "replied",
  },
  {
    name: "Pooja Patel",
    rating: 5,
    stars: 5,
    review: "Excellent! Very satisfied with the results.",
    source: "Google",
    date: "Mar 28, 2024",
    status: "replied",
    aiSuggest: true,
  },
  {
    name: "Arjun Verma",
    rating: 4.5,
    stars: 5,
    review: "Happy with the support provided.",
    source: "Google",
    date: "Mar 27, 2024",
    status: "pending",
  },
  {
    name: "Sunil Joshi",
    rating: 4.23,
    stars: 4,
    review: "Good experience. Thank you!",
    source: "Facebook",
    date: "Mar 26, 2024",
    status: "replied",
  },
  {
    name: "Sunil Joshi",
    rating: 3.8,
    stars: 4,
    review: "Decent service.",
    source: "Google",
    date: "Mar 25, 2024",
    status: "suggest",
    suggestCount: 3,
    rodon: true,
  },
];

function Stars({ count, size = "small" }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.25 }}>
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon
          key={i}
          sx={{
            color: i <= count ? "#eab308" : "#e5e7eb",
            fontSize: size === "small" ? 16 : 20,
          }}
        />
      ))}
    </Box>
  );
}

export default function ReviewsPage() {
  const [activeTab, setActiveTab] = useState("Rating Summary");

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Typography variant="h4" fontWeight={700} sx={{ color: "#111827" }}>
            4.5
          </Typography>
          <Stars count={5} size="medium" />
          <Typography variant="body2" sx={{ color: "#6b7280", ml: 0.5 }}>
            + 328 Reviews
          </Typography>
        </Box>

        <Stack direction="row" alignItems="center" flexWrap="wrap" gap={2} sx={{ mb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Button
              onClick={() => setActiveTab("Rating Summary")}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                color: "#111827",
                borderBottom: activeTab === "Rating Summary" ? "2px solid #2563eb" : "none",
                borderRadius: 0,
                pb: 0.5,
                minWidth: 0,
                px: 0,
              }}
            >
              Rating Summary
            </Button>
            <Button
              onClick={() => setActiveTab("All")}
              sx={{
                textTransform: "none",
                fontWeight: 500,
                color: "#6b7280",
                "&:hover": { bgcolor: "transparent", color: "#111827" },
              }}
            >
              All
            </Button>
            <Button
              onClick={() => setActiveTab("Replied")}
              sx={{
                textTransform: "none",
                fontWeight: 500,
                color: "#6b7280",
                "&:hover": { bgcolor: "transparent", color: "#111827" },
              }}
            >
              Replied
              <Chip label="265" size="small" sx={{ ml: 1, bgcolor: "#f3f4f6", fontSize: 12, height: 20 }} />
            </Button>
            <Button
              onClick={() => setActiveTab("Pending")}
              sx={{
                textTransform: "none",
                fontWeight: 500,
                color: "#6b7280",
                "&:hover": { bgcolor: "transparent", color: "#111827" },
              }}
            >
              Pending Approval
              <Chip label="8" size="small" sx={{ ml: 1, bgcolor: "#f3f4f6", fontSize: 12, height: 20 }} />
            </Button>
          </Box>
          <TextField
            placeholder="Search Posts..."
            size="small"
            sx={{
              ml: "auto",
              minWidth: 220,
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
                  <KeyboardArrowDownIcon sx={{ color: "#9ca3af", fontSize: 18 }} />
                </InputAdornment>
              ),
            }}
          />
        </Stack>
      </Box>

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          border: "1px solid #e5e7eb",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <Table sx={{ minWidth: 900 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: "#f9fafb" }}>
              <TableCell sx={{ fontWeight: 600, color: "#374151", py: 1.5 }}>
                Name
                <IconButton size="small" sx={{ ml: 0.25, color: "#9ca3af" }}>
                  <KeyboardArrowDownIcon fontSize="small" />
                </IconButton>
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#374151", py: 1.5 }}>
                Rating
                <IconButton size="small" sx={{ ml: 0.25, color: "#9ca3af" }}>
                  <KeyboardArrowDownIcon fontSize="small" />
                </IconButton>
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#374151", py: 1.5 }}>
                Source
                <IconButton size="small" sx={{ ml: 0.25, color: "#9ca3af" }}>
                  <KeyboardArrowDownIcon fontSize="small" />
                </IconButton>
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#374151", py: 1.5 }}>
                Date
                <IconButton size="small" sx={{ ml: 0.25, color: "#9ca3af" }}>
                  <KeyboardArrowDownIcon fontSize="small" />
                </IconButton>
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#374151", py: 1.5 }}>
                Status
                <IconButton size="small" sx={{ ml: 0.25, color: "#9ca3af" }}>
                  <KeyboardArrowDownIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {REVIEWS_DATA.map((row, idx) => (
              <TableRow key={idx} sx={{ "&:hover": { bgcolor: "#fafafa" } }}>
                <TableCell sx={{ py: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Avatar
                      sx={{
                        width: 40,
                        height: 40,
                        bgcolor: "#2563eb",
                        fontSize: 14,
                      }}
                    >
                      {row.name.split(" ").map((n) => n[0]).join("")}
                    </Avatar>
                    <Box>
                      <Typography variant="body2" fontWeight={600} sx={{ color: "#111827" }}>
                        {row.name}
                      </Typography>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.25 }}>
                        <Stars count={row.stars} />
                        <Typography variant="caption" sx={{ color: "#6b7280" }}>
                          {row.rating}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell sx={{ py: 2, maxWidth: 320 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mb: 0.5 }}>
                    <Stars count={row.stars} />
                    <Typography variant="caption" sx={{ color: "#6b7280" }}>
                      {row.rating}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: "#374151", fontSize: 13 }}>
                    {row.review}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500 }}>
                    {row.source === "Google" ? "G Google" : "f Facebook"}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Typography variant="body2" sx={{ color: "#6b7280" }}>
                    {row.date}
                  </Typography>
                </TableCell>
                <TableCell sx={{ py: 2 }}>
                  <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 0.5 }}>
                    {row.status === "replied" && (
                      <Chip
                        icon={<ArrowForwardIcon sx={{ fontSize: 14 }} />}
                        label="Replied"
                        size="small"
                        sx={{
                          bgcolor: "#dcfce7",
                          color: "#166534",
                          fontWeight: 500,
                          "& .MuiChip-icon": { color: "#166534" },
                        }}
                      />
                    )}
                    {row.status === "pending" && (
                      <>
                        <Chip
                          label="Pending Approval"
                          size="small"
                          sx={{
                            bgcolor: "#fed7aa",
                            color: "#9a3412",
                            fontWeight: 500,
                          }}
                        />
                        <Box sx={{ display: "flex", gap: 1, mt: 0.5 }}>
                          <Button size="small" sx={{ textTransform: "none", color: "#6b7280", minWidth: 0 }}>
                            Suggest
                          </Button>
                          <Button size="small" sx={{ textTransform: "none", color: "#2563eb", minWidth: 0 }}>
                            Reply
                          </Button>
                        </Box>
                      </>
                    )}
                    {row.status === "replied" && row.aiSuggest && (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 0.5 }}>
                        <Button
                          size="small"
                          sx={{
                            textTransform: "none",
                            bgcolor: "#dbeafe",
                            color: "#1d4ed8",
                            fontWeight: 500,
                            "&:hover": { bgcolor: "#bfdbfe" },
                          }}
                        >
                          AI Suggest Reply
                        </Button>
                        <IconButton size="small" sx={{ color: "#6b7280" }}>
                          <SettingsIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" sx={{ color: "#6b7280" }}>
                          <MoreVertIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    )}
                    {row.status === "suggest" && (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, flexWrap: "wrap" }}>
                        <Button size="small" sx={{ textTransform: "none", color: "#6b7280", minWidth: 0 }}>
                          Suggest
                        </Button>
                        <Typography component="span" variant="caption" sx={{ color: "#6b7280" }}>
                          {row.suggestCount}
                        </Typography>
                        <StarIcon sx={{ color: "#eab308", fontSize: 14 }} />
                        <Typography component="span" variant="caption" sx={{ color: "#6b7280" }}>
                          Rodon
                        </Typography>
                        <KeyboardArrowDownIcon sx={{ color: "#9ca3af", fontSize: 16 }} />
                        <IconButton size="small" sx={{ color: "#6b7280" }}>
                          <MoreVertIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    )}
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
