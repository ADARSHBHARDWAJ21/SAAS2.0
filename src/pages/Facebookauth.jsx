import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  IconButton,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
  Avatar,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";

import MoreVertIcon from "@mui/icons-material/MoreVert";
import CallIcon from "@mui/icons-material/Call";
import ChatIcon from "@mui/icons-material/Chat";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import AddIcon from "@mui/icons-material/Add";

import { LineChart, Line, ResponsiveContainer } from "recharts";
import { supabase } from "../lib/supabase";

const completedChartData = [
  { v: 30 },
  { v: 35 },
  { v: 42 },
  { v: 46 },
];

function LeadCard({ lead }) {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 2,
        border: "1px solid #e5e7eb",
        mb: 1.5,
      }}
    >
      <CardContent sx={{ p: 1.5 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Avatar sx={{ width: 36, height: 36, bgcolor: "#2563eb" }}>
            {lead.name?.charAt(0)}
          </Avatar>

          <IconButton size="small">
            <MoreVertIcon fontSize="small" />
          </IconButton>
        </Box>

        <Typography fontWeight={600} sx={{ mt: 1 }}>
          {lead.name}
        </Typography>

        <Typography variant="caption" sx={{ color: "#6b7280" }}>
          {lead.phone}
        </Typography>

        <Box sx={{ mt: 1 }}>
          <Chip
            size="small"
            label={lead.source || "Lead"}
            sx={{
              fontSize: 10,
              height: 20,
              bgcolor: "#f3f4f6",
              color: "#374151",
            }}
          />
        </Box>

        {/* Follow-up date + remark */}

        {lead.follow_up_date && (
          <Box sx={{ mt: 1 }}>
            <Chip
              size="small"
              label={lead.follow_up_date}
              sx={{
                bgcolor: "#fed7aa",
                color: "#9a3412",
                mr: 0.5,
                fontSize: 10,
              }}
            />

            {lead.follow_up_note && (
              <Typography
                variant="caption"
                sx={{ color: "#6b7280", display: "block" }}
              >
                {lead.follow_up_note}
              </Typography>
            )}
          </Box>
        )}

        <Stack direction="row" spacing={0.5} sx={{ mt: 1 }}>
          <IconButton
            size="small"
            sx={{ color: "#16a34a" }}
            onClick={() => window.open(`tel:${lead.phone}`)}
          >
            <CallIcon fontSize="small" />
          </IconButton>

          <IconButton size="small" sx={{ color: "#16a34a" }}>
            <ChatIcon fontSize="small" />
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function FollowUpsPage() {
  const [activeTab, setActiveTab] = useState("All 30");

  const [columns, setColumns] = useState({
    new: [],
    contacted: [],
    interested: [],
    notNow: [],
    converted: [],
  });

  const [dueToday, setDueToday] = useState(0);
  const [totalFollowUps, setTotalFollowUps] = useState(0);

  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {

    // IMPORTANT: only fetch follow-up leads
    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .not("follow_up_date", "is", null);

    if (error) {
      console.error(error);
      return;
    }

    const grouped = {
      new: [],
      contacted: [],
      interested: [],
      notNow: [],
      converted: [],
    };

    const today = new Date().toISOString().split("T")[0];

    let todayCount = 0;

    data.forEach((lead) => {

      if (!lead.follow_up_date) return;

      if (lead.follow_up_date === today) {
        todayCount++;
      }

      const status = lead.status?.toLowerCase();

      if (status === "contacted") grouped.contacted.push(lead);
      else if (status === "interested") grouped.interested.push(lead);
      else if (status === "not now") grouped.notNow.push(lead);
      else if (status === "converted") grouped.converted.push(lead);
      else grouped.new.push(lead);
    });

    setColumns(grouped);
    setDueToday(todayCount);
    setTotalFollowUps(data.length);
  }

  const KANBAN_COLUMNS = [
    { id: "new", title: "New", badgeColor: "#2563eb" },
    { id: "contacted", title: "Contacted", badgeColor: "#ea580c" },
    { id: "interested", title: "Interested", badgeColor: "#ea580c" },
    { id: "notNow", title: "Not Now", badgeColor: "#6b7280" },
    { id: "converted", title: "Converted", badgeColor: "#16a34a" },
  ];

  return (
    <Box>

      {/* Top Controls */}

      <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
        <Stack direction="row" spacing={1}>
          <Button
            variant="contained"
            size="small"
            onClick={() => setActiveTab("All 30")}
            sx={{ textTransform: "none" }}
          >
            All 30
          </Button>

          <FormControl size="small">
            <Select value="month">
              <MenuItem value="month">This Month</MenuItem>
            </Select>
          </FormControl>
        </Stack>

        <Button
          variant="outlined"
          size="small"
          startIcon={<KeyboardArrowUpIcon />}
        >
          Export
        </Button>
      </Stack>

      <Box sx={{ display: "flex", gap: 2 }}>

        {/* Kanban */}

        <Box sx={{ flex: 1, display: "flex", gap: 2, overflowX: "auto" }}>
          {KANBAN_COLUMNS.map((col) => (
            <Card
              key={col.id}
              elevation={0}
              sx={{
                minWidth: 280,
                border: "1px solid #e5e7eb",
                bgcolor: "#fafafa",
              }}
            >

              <Box
                sx={{
                  p: 1.5,
                  borderBottom: "1px solid #e5e7eb",
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >

                <Stack direction="row" spacing={1}>
                  <Typography fontWeight={600}>
                    {col.title}
                  </Typography>

                  <Chip
                    label={columns[col.id].length}
                    size="small"
                    sx={{
                      bgcolor: col.badgeColor,
                      color: "white",
                    }}
                  />
                </Stack>

                <IconButton size="small">
                  <MoreVertIcon fontSize="small" />
                </IconButton>

              </Box>

              <CardContent sx={{ p: 1.5 }}>
                {columns[col.id].map((lead) => (
                  <LeadCard key={lead.id} lead={lead} />
                ))}
              </CardContent>

            </Card>
          ))}
        </Box>

        {/* Right Panel */}

        <Box sx={{ width: 280 }}>

          <Card sx={{ mb: 1 }}>
            <CardContent sx={{ display: "flex", gap: 1 }}>
              <CalendarTodayIcon fontSize="small" />
              <Typography variant="body2">
                {totalFollowUps} follow-ups due
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ mb: 1 }}>
            <CardContent sx={{ display: "flex", gap: 1 }}>
              <MailOutlineIcon fontSize="small" />
              <Typography variant="body2">
                {dueToday} follow-ups due today
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ mb: 1 }}>
            <CardContent>

              <Typography fontWeight={600}>
                Follow-Ups Completed
              </Typography>

              <Typography variant="h5">46</Typography>

              <ResponsiveContainer width="100%" height={40}>
                <LineChart data={completedChartData}>
                  <Line
                    type="monotone"
                    dataKey="v"
                    stroke="#16a34a"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>

            </CardContent>
          </Card>

          <Button
            variant="contained"
            fullWidth
            startIcon={<AddIcon />}
            sx={{
              bgcolor: "#16a34a",
              textTransform: "none",
              mt: 1,
            }}
          >
            Add New Lead
          </Button>

        </Box>

      </Box>

    </Box>
  );
}