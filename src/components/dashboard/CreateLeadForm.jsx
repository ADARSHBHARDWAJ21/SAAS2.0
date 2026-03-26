import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  MenuItem,
} from "@mui/material";
import { supabase } from "../../lib/supabase";

export default function CreateLeadForm({ onClose }) {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("");
  const [source, setSource] = useState("");

  async function createLead() {

    const { error } = await supabase
      .from("leads")
      .insert([
        {
          name,
          phone,
          interest,
          source,
          status: "New"
        }
      ]);

    if (error) {
      alert("Error creating lead");
      console.log(error);
      return;
    }

    alert("Lead Created");

    onClose();
  }

  return (
    <Box sx={{ mt: 2, p: 2, border: "1px solid #eee", borderRadius: 2 }}>

      <TextField
        fullWidth
        label="Name"
        sx={{ mb: 2 }}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <TextField
        fullWidth
        label="Phone"
        sx={{ mb: 2 }}
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <TextField
        fullWidth
        label="Interest"
        sx={{ mb: 2 }}
        value={interest}
        onChange={(e) => setInterest(e.target.value)}
      />

      <TextField
        select
        fullWidth
        label="Source"
        sx={{ mb: 2 }}
        value={source}
        onChange={(e) => setSource(e.target.value)}
      >
        <MenuItem value="Facebook Ad">Facebook Ad</MenuItem>
        <MenuItem value="Google Search">Google Search</MenuItem>
        <MenuItem value="Website Form">Website Form</MenuItem>
      </TextField>

      <Button
        variant="contained"
        onClick={createLead}
        sx={{ bgcolor: "#16a34a" }}
      >
        Create Lead
      </Button>

    </Box>
  );
}