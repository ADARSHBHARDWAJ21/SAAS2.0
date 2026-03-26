import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Checkbox,
  Chip,
  Stack,
  IconButton,
  Typography,
} from "@mui/material";

import CallIcon from "@mui/icons-material/Call";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import EmailIcon from "@mui/icons-material/Email";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

import { supabase } from "../../lib/supabase";

export default function RecentLeadsTable({ refreshKey }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLeads = useCallback(async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(10);

    if (error) {
      console.error("Error fetching leads:", error.message);
    } else {
      setRows(data || []);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    let mounted = true;

    const loadLeads = async () => {
      if (!mounted) return;
      await fetchLeads();
    };

    loadLeads();

    return () => {
      mounted = false;
    };
  }, [fetchLeads, refreshKey]);

  function callLead(phone) {
    if (!phone) return;
    window.open(`tel:${phone}`);
  }

  function whatsappLead(phone) {
    if (!phone) return;
    window.open(`https://wa.me/${phone}`, "_blank");
  }

  function emailLead(email) {
    if (!email) return;
    window.open(`mailto:${email}`);
  }

  function getStatusColor(status) {
    switch (status) {
      case "New":
        return "primary";
      case "Contacted":
        return "success";
      case "Follow-Up":
        return "warning";
      case "Converted":
        return "secondary";
      default:
        return "default";
    }
  }

  return (
    <Box
      sx={{
        borderRadius: 3,
        bgcolor: "white",
        boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
      }}
    >
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight="bold">
          Recent Leads
        </Typography>
      </Box>

      <Box sx={{ px: 3, pb: 3, overflowX: "auto" }}>
        <Box
          component="table"
          sx={{
            width: "100%",
            borderCollapse: "separate",
            borderSpacing: "0 12px",
          }}
        >
          <thead>
            <tr style={{ background: "#f1f5f9" }}>
              <th style={{ padding: "12px" }}>
                <Checkbox />
              </th>
              <th>Name</th>
              <th>Phone</th>
              <th>Interest</th>
              <th>Source</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7">
                  <Typography sx={{ p: 3 }}>Loading leads...</Typography>
                </td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan="7">
                  <Typography sx={{ p: 3 }}>No leads found</Typography>
                </td>
              </tr>
            ) : (
              rows.map((lead) => (
                <tr
                  key={lead.id}
                  style={{
                    background: "white",
                    boxShadow: "0 2px 8px rgba(15,23,42,0.06)",
                    transition: "all 0.2s",
                  }}
                >
                  <td style={{ padding: "12px" }}>
                    <Checkbox />
                  </td>

                  <td style={{ fontWeight: 500 }}>{lead.name || "-"}</td>
                  <td>{lead.phone || "-"}</td>

                  <td>
                    <Chip
                      label={lead.interest || "General"}
                      sx={{
                        backgroundColor: "#f1f5f9",
                        fontWeight: 500,
                      }}
                    />
                  </td>

                  <td>{lead.source || "-"}</td>

                  <td>
                    <Chip
                      label={lead.status || "New"}
                      color={getStatusColor(lead.status)}
                      sx={{ fontWeight: 500 }}
                    />
                  </td>

                  <td>
                    <Stack direction="row" spacing={1}>
                      <IconButton
                        size="small"
                        sx={{ bgcolor: "#e0f2fe" }}
                        onClick={() => callLead(lead.phone)}
                      >
                        <CallIcon fontSize="small" />
                      </IconButton>

                      <IconButton
                        size="small"
                        sx={{ bgcolor: "#dcfce7" }}
                        onClick={() => whatsappLead(lead.phone)}
                      >
                        <WhatsAppIcon fontSize="small" />
                      </IconButton>

                      <IconButton
                        size="small"
                        sx={{ bgcolor: "#e0e7ff" }}
                        onClick={() => emailLead(lead.email)}
                      >
                        <EmailIcon fontSize="small" />
                      </IconButton>

                      <IconButton size="small">
                        <MoreHorizIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Box>
      </Box>
    </Box>
  );
}