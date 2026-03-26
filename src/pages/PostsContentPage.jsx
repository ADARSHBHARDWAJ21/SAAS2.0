import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Stack,
  Avatar,
  IconButton,
  Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ScheduleIcon from "@mui/icons-material/Schedule";
import EditIcon from "@mui/icons-material/Edit";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

const posts = [
  {
    title: "Limited Time Offer: 20% Off!",
    subtitle: "DSM Instant limited time offers...",
    date: "Apr 4, 12:00 PM",
    status: "Scheduled",
  },
  {
    title: "Boost Your Online Presence With Our Expertise!",
    subtitle: "Boost your business online with our expert digital marketing...",
    date: "Apr 7, 11:00 AM",
    status: "Scheduled",
  },
  {
    title: "Spring Sale! Get 30% Off This Weekend!",
    subtitle: "Spring Sale Alert! Get 30% off this weekend only...",
    date: "Apr 11, 11:00 AM",
    status: "Scheduled",
  },
  {
    title: "Customer Testimonial: What Our Clients Say",
    subtitle: "Hear from our satisfied customers...",
    date: "Apr 19, 5:30 PM",
    status: "Scheduled",
  },
];

export default function PostsContentPage() {
  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 3,
          mb: 2,
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Typography
            variant="body2"
            sx={{
              pb: 1,
              borderBottom: "2px solid #2563eb",
              fontWeight: 600,
              color: "#111827",
            }}
          >
            Drafts
          </Typography>
          <Typography variant="body2" sx={{ color: "#6b7280", pb: 1 }}>
            Scheduled <Chip label={4} size="small" sx={{ ml: 0.5, height: 18 }} />
          </Typography>
          <Typography variant="body2" sx={{ color: "#6b7280", pb: 1 }}>
            Published
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "260px 1.6fr 0.9fr" },
          gap: 2,
        }}
      >
        <Card
          elevation={0}
          sx={{
            borderRadius: 2,
            border: "1px solid #e5e7eb",
          }}
        >
          <CardContent sx={{ p: 2 }}>
            <Typography
              variant="subtitle2"
              fontWeight={700}
              sx={{ mb: 1, color: "#111827" }}
            >
              Scheduled Posts
            </Typography>
            <Box
              sx={{
                mt: 1,
                borderRadius: 2,
                bgcolor: "#0f172a",
                color: "white",
                p: 1.5,
              }}
            >
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                Apr 4, 12:00 PM
              </Typography>
              <Typography variant="body2" fontWeight={600}>
                Scheduled Today
              </Typography>
            </Box>
            <Box
              sx={{
                mt: 1,
                borderRadius: 2,
                p: 1.5,
                bgcolor: "#0b1220",
                color: "white",
              }}
            >
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                Scheduled (4)
              </Typography>
            </Box>
            <Box
              sx={{
                mt: 1,
                borderRadius: 2,
                p: 1.5,
                bgcolor: "#0b1220",
                color: "white",
              }}
            >
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                Drafts (1)
              </Typography>
            </Box>
          </CardContent>
        </Card>

        <Card
          elevation={0}
          sx={{
            borderRadius: 2,
            border: "1px solid #e5e7eb",
          }}
        >
          <CardContent sx={{ p: 2 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1.5,
              }}
            >
              <Typography variant="subtitle2" fontWeight={700}>
                Upcoming Posts
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <IconButton size="small">
                  <ScheduleIcon sx={{ fontSize: 18, color: "#9ca3af" }} />
                </IconButton>
                <TextField
                  placeholder="Search Posts..."
                  size="small"
                  sx={{
                    minWidth: 180,
                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "#f9fafb",
                      borderRadius: 999,
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: "#9ca3af" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Stack>
            </Box>

            <Stack spacing={1.5} sx={{ mt: 1 }}>
              {posts.map((post, idx) => (
                <Card
                  key={idx}
                  elevation={0}
                  sx={{
                    borderRadius: 2,
                    border: "1px solid #e5e7eb",
                    bgcolor: "white",
                  }}
                >
                  <CardContent sx={{ p: 1.5 }}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Box
                          sx={{
                            width: 56,
                            height: 40,
                            borderRadius: 1,
                            bgcolor: "#e5e7eb",
                          }}
                        />
                        <Box>
                          <Typography
                            variant="body2"
                            fontWeight={700}
                            sx={{ color: "#111827" }}
                          >
                            {post.title}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: "#6b7280", display: "block" }}
                          >
                            {post.subtitle}
                          </Typography>
                          <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                            <Chip
                              label="Scheduled"
                              size="small"
                              sx={{
                                bgcolor: "#e0f2fe",
                                color: "#0369a1",
                                height: 20,
                              }}
                            />
                          </Stack>
                        </Box>
                      </Stack>
                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{ minWidth: 160, justifyContent: "flex-end" }}
                      >
                        <Typography
                          variant="caption"
                          sx={{ color: "#6b7280", mr: 1 }}
                        >
                          {post.date}
                        </Typography>
                        <Button
                          size="small"
                          startIcon={<EditIcon sx={{ fontSize: 16 }} />}
                          sx={{
                            textTransform: "none",
                            bgcolor: "#e5e7eb",
                            color: "#111827",
                            borderRadius: 999,
                            px: 1.5,
                          }}
                        >
                          Edit
                        </Button>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Card
          elevation={0}
          sx={{
            borderRadius: 2,
            border: "1px solid #e5e7eb",
          }}
        >
          <CardContent sx={{ p: 2 }}>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5 }}>
              Create Post
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
              <Chip
                label="Single Post"
                size="small"
                sx={{
                  bgcolor: "#2563eb",
                  color: "white",
                  fontWeight: 600,
                }}
              />
              <Chip
                label="Multiple Posts"
                size="small"
                sx={{ bgcolor: "#e5e7eb", color: "#374151" }}
              />
            </Stack>

            <Typography
              variant="caption"
              sx={{ color: "#6b7280", mb: 0.5, display: "block" }}
            >
              Platform
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>
              <Chip
                label="Meta"
                size="small"
                sx={{ bgcolor: "#e5e7eb", color: "#374151" }}
              />
              <Chip
                label="Google"
                size="small"
                sx={{ bgcolor: "#2563eb", color: "white" }}
              />
            </Stack>

            <TextField
              placeholder="Enter caption..."
              multiline
              minRows={3}
              fullWidth
              sx={{
                mb: 1.5,
                "& .MuiOutlinedInput-root": {
                  bgcolor: "#f9fafb",
                  borderRadius: 2,
                },
              }}
            />

            <Divider sx={{ my: 1.5 }} />

            <Stack spacing={1.5}>
              <Box>
                <Typography variant="caption" sx={{ color: "#6b7280" }}>
                  Images
                </Typography>
                <Button
                  size="small"
                  variant="outlined"
                  sx={{
                    mt: 0.5,
                    textTransform: "none",
                    borderRadius: 999,
                  }}
                >
                  Attach
                </Button>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: "#6b7280" }}>
                  Date & Time
                </Typography>
                <TextField
                  size="small"
                  value="April 21, 10:00"
                  fullWidth
                  sx={{
                    mt: 0.5,
                    "& .MuiOutlinedInput-root": { borderRadius: 2 },
                  }}
                />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: "#6b7280" }}>
                  Location (Optional)
                </Typography>
                <TextField
                  size="small"
                  placeholder="Location"
                  fullWidth
                  sx={{
                    mt: 0.5,
                    "& .MuiOutlinedInput-root": { borderRadius: 2 },
                  }}
                />
              </Box>
            </Stack>

            <Button
              fullWidth
              variant="contained"
              sx={{
                mt: 2,
                bgcolor: "#16a34a",
                textTransform: "none",
                fontWeight: 700,
                borderRadius: 2,
              }}
            >
              Schedule Post
            </Button>

            <Card
              elevation={0}
              sx={{
                mt: 2,
                borderRadius: 2,
                border: "1px solid #e5e7eb",
              }}
            >
              <CardContent sx={{ p: 1.5 }}>
                <Typography
                  variant="subtitle2"
                  fontWeight={700}
                  sx={{ mb: 0.5 }}
                >
                  Recent Activity
                </Typography>
                <Stack direction="row" spacing={1.5} alignItems="flex-start">
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: "#2563eb",
                      fontSize: 14,
                    }}
                  >
                    M
                  </Avatar>
                  <Box>
                    <Typography variant="body2" sx={{ color: "#111827" }}>
                      My Digital Store
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#6b7280" }}>
                      Hear from our satisfied customers about how we helped them
                      grow their business.
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}

