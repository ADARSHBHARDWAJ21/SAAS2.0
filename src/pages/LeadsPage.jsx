import React, { useState, useEffect, useCallback } from "react";
import {
  Box,
  TextField,
  InputAdornment,
  Button,
  Select,
  MenuItem,
  FormControl,
  Checkbox,
  Chip,
  Stack,
  IconButton,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  Menu
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CallIcon from "@mui/icons-material/Call";
import ChatIcon from "@mui/icons-material/Chat";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

import { supabase } from "../lib/supabase";
import CreateLeadForm from "../components/dashboard/CreateLeadForm";

export default function LeadsPage() {

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openForm, setOpenForm] = useState(false);

  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedLead, setSelectedLead] = useState(null);

  const [followDialog, setFollowDialog] = useState(false);
  const [followDate, setFollowDate] = useState("");
  const [followNote, setFollowNote] = useState("");

  const fetchLeads = useCallback(async () => {

    setLoading(true);

    const { data } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });

    setLeads(data || []);
    setLoading(false);

  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  function getStatusColor(status) {

    switch (status) {

      case "New":
        return "#dbeafe";

      case "Contacted":
        return "#fed7aa";

      case "Follow-Up":
        return "#bbf7d0";

      case "Interested":
        return "#86efac";

      case "Converted":
        return "#22c55e";

      default:
        return "#e5e7eb";
    }
  }

  function openMenu(event, lead) {
    setMenuAnchor(event.currentTarget);
    setSelectedLead(lead);
  }

  function closeMenu() {
    setMenuAnchor(null);
  }

  async function updateStatus(status) {

    if (!selectedLead) return;

    const { error } = await supabase
      .from("leads")
      .update({ status })
      .eq("id", selectedLead.id);

    if (!error) fetchLeads();

    closeMenu();
  }

  async function addFollowUp() {

    if (!selectedLead) return;

    await supabase
      .from("leads")
      .update({
        status: "Follow-Up",
        follow_up_date: followDate,
        follow_up_note: followNote
      })
      .eq("id", selectedLead.id);

    setFollowDialog(false);
    setFollowDate("");
    setFollowNote("");

    fetchLeads();
  }

  return (
    <Box>

      {/* Top Bar */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          alignItems: "center",
          mb: 2,
        }}
      >

        <TextField
          placeholder="Search leads..."
          size="small"
          sx={{
            flex: "1 1 200px",
            minWidth: 200,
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
          }}
        />

        <FormControl size="small" sx={{ minWidth: 140 }}>
          <Select
            value="all"
            sx={{
              backgroundColor: "#f9fafb",
              borderRadius: 2,
            }}
          >
            <MenuItem value="all">All Campaigns</MenuItem>
          </Select>
        </FormControl>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenForm(true)}
          sx={{
            bgcolor: "#2563eb",
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
            px: 2,
          }}
        >
          Add Lead
        </Button>

      </Box>

      {/* Leads Table */}
      <Box
        sx={{
          borderRadius: 2,
          border: "1px solid #e5e7eb",
          overflow: "hidden",
        }}
      >

        <Box component="table" sx={{ width: "100%" }}>

          <thead>

            <tr style={{ backgroundColor: "#f9fafb" }}>

              <th style={{ padding: "12px 16px" }}>
                <Checkbox size="small" />
              </th>

              <th style={{ padding: "12px 16px" }}>Name</th>
              <th style={{ padding: "12px 16px" }}>Phone</th>
              <th style={{ padding: "12px 16px" }}>Interest</th>
              <th style={{ padding: "12px 16px" }}>Source</th>
              <th style={{ padding: "12px 16px" }}>Status</th>
              <th style={{ padding: "12px 16px" }}>Actions</th>

            </tr>

          </thead>

          <tbody>

            {loading ? (

              <tr>
                <td colSpan="7">
                  <Typography sx={{ p: 3 }}>
                    Loading leads...
                  </Typography>
                </td>
              </tr>

            ) : leads.map((lead) => (

              <tr
                key={lead.id}
                style={{ borderBottom: "1px solid #e5e7eb" }}
              >

                <td style={{ padding: "12px 16px" }}>
                  <Checkbox size="small" />
                </td>

                <td style={{ padding: "12px 16px", fontWeight: 500 }}>
                  {lead.name}
                </td>

                <td style={{ padding: "12px 16px" }}>
                  {lead.phone}
                </td>

                <td style={{ padding: "12px 16px" }}>
                  {lead.interest}
                </td>

                <td style={{ padding: "12px 16px" }}>
                  {lead.source}
                </td>

                <td style={{ padding: "12px 16px" }}>
                  <Chip
                    label={lead.status || "New"}
                    size="small"
                    sx={{
                      backgroundColor: getStatusColor(lead.status),
                      fontWeight: 500,
                    }}
                  />
                </td>

                <td style={{ padding: "12px 16px" }}>
                  <Stack direction="row" spacing={0.5}>

                    <IconButton
                      size="small"
                      onClick={() =>
                        window.open(`https://wa.me/${lead.phone}`)
                      }
                    >
                      <WhatsAppIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      size="small"
                      onClick={() =>
                        window.open(`tel:${lead.phone}`)
                      }
                    >
                      <CallIcon fontSize="small" />
                    </IconButton>

                    <IconButton size="small">
                      <ChatIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      size="small"
                      onClick={(e) => openMenu(e, lead)}
                    >
                      <MoreHorizIcon fontSize="small" />
                    </IconButton>

                  </Stack>
                </td>

              </tr>

            ))}

          </tbody>

        </Box>

      </Box>

      {/* Actions Menu */}

      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={closeMenu}
      >

        <MenuItem
          onClick={() => {
            closeMenu();
            setFollowDialog(true);
          }}
        >
          Add to Follow-Up
        </MenuItem>

        <MenuItem onClick={() => updateStatus("Contacted")}>
          Mark Contacted
        </MenuItem>

        <MenuItem onClick={() => updateStatus("Interested")}>
          Mark Interested
        </MenuItem>

        <MenuItem onClick={() => updateStatus("Converted")}>
          Mark Converted
        </MenuItem>

        <MenuItem onClick={() => updateStatus("Not Now")}>
          Not Interested
        </MenuItem>

      </Menu>

      {/* Follow-Up Dialog */}

      <Dialog
        open={followDialog}
        onClose={() => setFollowDialog(false)}
        maxWidth="xs"
        fullWidth
      >

        <DialogTitle>Schedule Follow-Up</DialogTitle>

        <DialogContent>

          <TextField
            type="date"
            label="Follow-Up Date"
            fullWidth
            InputLabelProps={{ shrink: true }}
            value={followDate}
            onChange={(e) => setFollowDate(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Remark"
            fullWidth
            multiline
            rows={3}
            value={followNote}
            onChange={(e) => setFollowNote(e.target.value)}
          />

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            onClick={addFollowUp}
          >
            Save Follow-Up
          </Button>

        </DialogContent>

      </Dialog>

      {/* Add Lead Modal */}

      <Dialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        maxWidth="sm"
        fullWidth
      >

        <DialogTitle>Add New Lead</DialogTitle>

        <DialogContent>

          <CreateLeadForm
            onClose={() => {
              setOpenForm(false);
              fetchLeads();
            }}
          />

        </DialogContent>

      </Dialog>

    </Box>
  );
}