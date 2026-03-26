import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
  Button,
  IconButton,
  Divider,
  Switch,
  FormControlLabel,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { LineChart, Line, ResponsiveContainer } from "recharts";

const topStats = [
  {
    title: "Leads Generated",
    value: "345",
    deltaMain: "+ 256",
    deltaSub: "+ 156",
    tone: "blue",
  },
  {
    title: "Conversion Rate",
    value: "13.9%",
    deltaMain: "+ 2.1%",
    deltaSub: "+ 21%",
    tone: "green",
  },
  {
    title: "Revenue Impact",
    value: "₹2,40,000",
    deltaMain: "~ ₹48,000",
    deltaSub: "",
    tone: "green",
  },
  {
    title: "Top Campaign",
    value: "Spring Sale Ad",
    deltaMain: "140",
    deltaSub: "Leads | CPL ₹142",
    tone: "neutral",
  },
];

const performanceLine = [
  { m: "March 2024", v: 140 },
  { m: "Mar 25", v: 155 },
  { m: "Apr 1", v: 180 },
  { m: "Apr 3,2024", v: 200 },
];

function DonutScore({ value = 72, label = "Good" }) {
  return (
    <Box
      sx={{
        width: 150,
        height: 150,
        borderRadius: "50%",
        background:
          "conic-gradient(#16a34a 0 62%, #f59e0b 62% 78%, #e5e7eb 78% 100%)",
        position: "relative",
        display: "grid",
        placeItems: "center",
      }}
    >
      <Box
        sx={{
          width: 112,
          height: 112,
          borderRadius: "50%",
          bgcolor: "white",
          boxShadow: "inset 0 0 0 1px #e5e7eb",
          display: "grid",
          placeItems: "center",
          textAlign: "center",
        }}
      >
        <Typography variant="h4" fontWeight={700} sx={{ lineHeight: 1 }}>
          {value}
        </Typography>
        <Typography variant="body2" sx={{ color: "#16a34a", fontWeight: 600 }}>
          {label}
        </Typography>
      </Box>
    </Box>
  );
}

function StatCard({ s }) {
  const isBlue = s.tone === "blue";
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 2,
        border: "1px solid #e5e7eb",
        background:
          "linear-gradient(180deg, #ffffff 0%, #ffffff 60%, rgba(59,130,246,0.08) 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(120% 90% at 70% 50%, rgba(37,99,235,0.18) 0%, transparent 65%)",
          opacity: isBlue ? 1 : 0.5,
          pointerEvents: "none",
        }}
      />
      <CardContent sx={{ position: "relative", p: 2.25 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="body2" sx={{ color: "#374151", fontWeight: 600 }}>
            {s.title}
          </Typography>
          <IconButton size="small" sx={{ color: "#9ca3af" }}>
            <MoreHorizIcon fontSize="small" />
          </IconButton>
        </Stack>
        <Typography
          variant="h4"
          fontWeight={800}
          sx={{ mt: 0.75, color: "#111827" }}
        >
          {s.value}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 0.75 }}>
          {s.deltaMain && (
            <Typography
              variant="caption"
              sx={{
                color: s.tone === "green" ? "#16a34a" : "#6b7280",
                fontWeight: 700,
              }}
            >
              {s.deltaMain}
            </Typography>
          )}
          {s.deltaSub && (
            <Typography variant="caption" sx={{ color: "#6b7280" }}>
              {s.deltaSub}
            </Typography>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

function BarRow({ label, value }) {
  return (
    <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 1 }}>
      <Box
        sx={{
          height: 8,
          flex: 1,
          bgcolor: "#e5e7eb",
          borderRadius: 999,
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            width: `${value}%`,
            height: "100%",
            bgcolor: "#22c55e",
            borderRadius: 999,
          }}
        />
      </Box>
      <Typography variant="body2" sx={{ color: "#374151", width: 40 }}>
        {label}
      </Typography>
    </Stack>
  );
}

export default function ReportsPage() {
  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Button
          endIcon={<KeyboardArrowDownIcon />}
          sx={{
            textTransform: "none",
            color: "#111827",
            fontWeight: 700,
            fontSize: 18,
            px: 0,
            "&:hover": { bgcolor: "transparent" },
          }}
        >
          April&nbsp;&nbsp;2024
        </Button>
        <IconButton size="small" sx={{ color: "#9ca3af" }}>
          <KeyboardArrowDownIcon />
        </IconButton>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" },
          gap: 2,
          mb: 2,
        }}
      >
        {topStats.map((s) => (
          <StatCard key={s.title} s={s} />
        ))}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "2fr 1fr" },
          gap: 2,
          mb: 2,
        }}
      >
        <Card elevation={0} sx={{ borderRadius: 2, border: "1px solid #e5e7eb" }}>
          <CardContent sx={{ p: 2.25 }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Typography variant="subtitle1" fontWeight={800}>
                Performance Overview
              </Typography>
              <IconButton size="small" sx={{ color: "#9ca3af" }}>
                <MoreHorizIcon fontSize="small" />
              </IconButton>
            </Stack>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "220px 1fr 1fr" },
                gap: 2,
                mt: 2,
                alignItems: "center",
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <DonutScore value={72} label="Good" />
                <Chip
                  label="PeER  Too,000"
                  size="small"
                  sx={{
                    alignSelf: "flex-start",
                    bgcolor: "#eef2ff",
                    color: "#374151",
                    fontWeight: 600,
                  }}
                />
              </Box>

              <Box>
                <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1 }}>
                  Leads Breakdown
                </Typography>
                {[
                  ["Facebook", 141],
                  ["Google", 127],
                  ["Website", 42],
                  ["Instagram", 28],
                  ["Other", 10],
                ].map(([k, v]) => (
                  <Stack
                    key={k}
                    direction="row"
                    justifyContent="space-between"
                    sx={{ py: 0.5 }}
                  >
                    <Typography variant="body2" sx={{ color: "#374151" }}>
                      {k}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#111827", fontWeight: 700 }}>
                      {v}
                    </Typography>
                  </Stack>
                ))}
              </Box>

              <Box>
                <Stack direction="row" alignItems="baseline" spacing={1}>
                  <Typography variant="h4" fontWeight={800}>
                    2,360
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#16a34a", fontWeight: 800 }}>
                    ~+16%
                  </Typography>
                </Stack>
                <Box sx={{ height: 110, mt: 1 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceLine}>
                      <Line
                        type="monotone"
                        dataKey="v"
                        stroke="#16a34a"
                        strokeWidth={3}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Box>
                <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
                  <Typography variant="caption" sx={{ color: "#6b7280" }}>
                    March 2024
                  </Typography>
                  <Typography variant="caption" sx={{ color: "#6b7280" }}>
                    April 2024
                  </Typography>
                </Stack>
              </Box>
            </Box>
          </CardContent>
        </Card>

        <Card elevation={0} sx={{ borderRadius: 2, border: "1px solid #e5e7eb" }}>
          <CardContent sx={{ p: 2.25 }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Typography variant="subtitle1" fontWeight={800}>
                Google Business Summary
              </Typography>
              <IconButton size="small" sx={{ color: "#9ca3af" }}>
                <MoreHorizIcon fontSize="small" />
              </IconButton>
            </Stack>

            <Box sx={{ mt: 2, display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: 2,
                  bgcolor: "#1d4ed8",
                  color: "white",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 900,
                }}
              >
                G
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" fontWeight={800}>
                  My Digital Store
                </Typography>
                <Typography variant="caption" sx={{ color: "#6b7280" }}>
                  140&nbsp; Leads &nbsp;|&nbsp; CPL ₹142
                </Typography>
              </Box>
            </Box>

            <Stack direction="row" justifyContent="space-between" sx={{ mt: 2 }}>
              <Typography variant="caption" sx={{ color: "#6b7280", fontWeight: 700 }}>
                April 2 2024
              </Typography>
              <KeyboardArrowDownIcon sx={{ color: "#9ca3af" }} />
            </Stack>

            <Box sx={{ mt: 1 }}>
              <BarRow label="90%" value={90} />
              <BarRow label="80%" value={80} />
              <BarRow label="70%" value={70} />
              <BarRow label="60%" value={60} />
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "2fr 1fr" },
          gap: 2,
        }}
      >
        <Card elevation={0} sx={{ borderRadius: 2, border: "1px solid #e5e7eb" }}>
          <CardContent sx={{ p: 2.25 }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <Typography variant="subtitle1" fontWeight={800}>
                Google Business Summary
              </Typography>
              <IconButton size="small" sx={{ color: "#9ca3af" }}>
                <MoreHorizIcon fontSize="small" />
              </IconButton>
            </Stack>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "220px 1fr 1fr" },
                gap: 2,
                mt: 2,
                alignItems: "start",
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                <DonutScore value={72} label="Good" />
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip
                    label="Tonged"
                    size="small"
                    sx={{ bgcolor: "#eef2ff", fontWeight: 600 }}
                  />
                  <Chip
                    label="✓"
                    size="small"
                    sx={{ bgcolor: "#dcfce7", color: "#166534", fontWeight: 900 }}
                  />
                </Stack>
              </Box>

              <Box>
                <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1 }}>
                  SEO Progress
                </Typography>
                {[
                  ["90%", 90],
                  ["80%", 80],
                  ["70%", 70],
                  ["60%", 60],
                ].map(([k, v]) => (
                  <Stack key={k} direction="row" alignItems="center" spacing={1} sx={{ mt: 1 }}>
                    <Box
                      sx={{
                        height: 8,
                        flex: 1,
                        bgcolor: "#e5e7eb",
                        borderRadius: 999,
                        overflow: "hidden",
                      }}
                    >
                      <Box
                        sx={{
                          width: `${v}%`,
                          height: "100%",
                          bgcolor: "#16a34a",
                        }}
                      />
                    </Box>
                    <Typography variant="body2" sx={{ color: "#374151", width: 40 }}>
                      {k}
                    </Typography>
                  </Stack>
                ))}
              </Box>

              <Box>
                <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1 }}>
                  Keyword Rankings
                </Typography>
                <Box
                  sx={{
                    border: "1px solid #e5e7eb",
                    borderRadius: 2,
                    overflow: "hidden",
                  }}
                >
                  <Box sx={{ display: "grid", gridTemplateColumns: "1.5fr 0.8fr 0.9fr", bgcolor: "#f9fafb" }}>
                    {["Keyword", "Rank", "Placement"].map((h) => (
                      <Box key={h} sx={{ px: 1.5, py: 1 }}>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: "#374151" }}>
                          {h}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                  {[
                    ["Gym Near Me", "#3", "+1"],
                    ["Best Salon in City", "#5", "new"],
                    ["Coaching Classes", "#8", "-1"],
                  ].map((r, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "1.5fr 0.8fr 0.9fr",
                        borderTop: i === 0 ? "none" : "1px solid #e5e7eb",
                      }}
                    >
                      <Box sx={{ px: 1.5, py: 1 }}>
                        <Typography variant="body2" sx={{ color: "#111827", fontWeight: 600 }}>
                          {r[0]}
                        </Typography>
                      </Box>
                      <Box sx={{ px: 1.5, py: 1 }}>
                        <Typography variant="body2" sx={{ color: "#374151" }}>
                          {r[1]}
                        </Typography>
                      </Box>
                      <Box sx={{ px: 1.5, py: 1 }}>
                        <Typography
                          variant="body2"
                          sx={{
                            color:
                              r[2] === "+1"
                                ? "#16a34a"
                                : r[2] === "-1"
                                ? "#dc2626"
                                : "#6b7280",
                            fontWeight: 700,
                          }}
                        >
                          {r[2]}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1 }}>
              Google Business
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1.2fr 0.5fr 0.5fr",
                border: "1px solid #e5e7eb",
                borderRadius: 2,
                overflow: "hidden",
              }}
            >
              <Box sx={{ px: 1.5, py: 1, bgcolor: "#f9fafb" }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: "#374151" }}>
                  My Digital Store
                </Typography>
              </Box>
              <Box sx={{ px: 1.5, py: 1, bgcolor: "#f9fafb" }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: "#374151" }}>
                  Leads
                </Typography>
              </Box>
              <Box sx={{ px: 1.5, py: 1, bgcolor: "#f9fafb" }}>
                <Typography variant="caption" sx={{ fontWeight: 800, color: "#374151" }}>
                  CPL
                </Typography>
              </Box>

              {[
                ["Facebook", "141", "₹141"],
                ["Google", "127", "₹127"],
              ].map((r, i) => (
                <React.Fragment key={i}>
                  <Box sx={{ px: 1.5, py: 1, borderTop: "1px solid #e5e7eb" }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {r[0]}
                    </Typography>
                  </Box>
                  <Box sx={{ px: 1.5, py: 1, borderTop: "1px solid #e5e7eb" }}>
                    <Typography variant="body2" sx={{ color: "#374151" }}>
                      {r[1]}
                    </Typography>
                  </Box>
                  <Box sx={{ px: 1.5, py: 1, borderTop: "1px solid #e5e7eb" }}>
                    <Typography variant="body2" sx={{ color: "#374151" }}>
                      {r[2]}
                    </Typography>
                  </Box>
                </React.Fragment>
              ))}
            </Box>
          </CardContent>
        </Card>

        <Stack spacing={2}>
          <Card elevation={0} sx={{ borderRadius: 2, border: "1px solid #e5e7eb" }}>
            <CardContent sx={{ p: 2.25 }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography variant="subtitle1" fontWeight={800}>
                  Google Business Summary
                </Typography>
                <IconButton size="small" sx={{ color: "#9ca3af" }}>
                  <MoreHorizIcon fontSize="small" />
                </IconButton>
              </Stack>

              <Box
                sx={{
                  mt: 2,
                  border: "1px solid #e5e7eb",
                  borderRadius: 2,
                  overflow: "hidden",
                }}
              >
                <Box sx={{ px: 1.5, py: 1, bgcolor: "#f9fafb" }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: "#374151" }}>
                    My Digital Store
                  </Typography>
                </Box>
                {[
                  ["Spring Sale Ad", "140", "₹142"],
                  ["Summer Special", "118", "₹156"],
                  ["Aesthetic Clinic Ad", "87", "₹200"],
                ].map((r, i) => (
                  <Box key={i} sx={{ px: 1.5, py: 1, borderTop: "1px solid #e5e7eb" }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" sx={{ fontWeight: 700, color: "#111827" }}>
                        {r[0]}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "#374151" }}>
                        {r[1]} &nbsp; | &nbsp; {r[2]}
                      </Typography>
                    </Stack>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>

          <Card elevation={0} sx={{ borderRadius: 2, border: "1px solid #e5e7eb" }}>
            <CardContent sx={{ p: 2.25 }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography variant="subtitle1" fontWeight={800}>
                  Email Notifications
                </Typography>
                <KeyboardArrowDownIcon sx={{ color: "#9ca3af" }} />
              </Stack>

              <Stack spacing={1.25} sx={{ mt: 2 }}>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label={
                    <Typography variant="body2" sx={{ fontWeight: 700, color: "#374151" }}>
                      Lead Alerts
                    </Typography>
                  }
                  sx={{ justifyContent: "space-between", m: 0 }}
                  labelPlacement="start"
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label={
                    <Typography variant="body2" sx={{ fontWeight: 700, color: "#374151" }}>
                      Review Alerts
                    </Typography>
                  }
                  sx={{ justifyContent: "space-between", m: 0 }}
                  labelPlacement="start"
                />
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </Box>
  );
}

