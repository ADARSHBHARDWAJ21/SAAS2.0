import React, { useState } from "react";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Divider,
  Grid,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  TextField,
  MenuItem,
  FormControl,
  Select,
  Stack,
  Chip,
  LinearProgress,
  Button
} from "@mui/material";

import SettingsIcon from "@mui/icons-material/Settings";
import PersonIcon from "@mui/icons-material/Person";
import GroupIcon from "@mui/icons-material/Group";
import IntegrationInstructionsIcon from "@mui/icons-material/IntegrationInstructions";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const performanceData = [
  { name: "Mar 2024", value: 1800 },
  { name: "Mar 25", value: 2100 },
  { name: "Apr 3", value: 2360 },
];

const leadsBreakdown = [
  { label: "Facebook", value: 141, color: "#3b82f6" },
  { label: "Google", value: 127, color: "#22c55e" },
  { label: "Website", value: 42, color: "#f97316" },
  { label: "Instagram", value: 25, color: "#ec4899" },
  { label: "Other", value: 10, color: "#6b7280" },
];

const seoProgress = [
  { label: "SEO Progress", value: 90 },
  { label: "Profile Strength", value: 80 },
  { label: "Review Volume", value: 70 },
  { label: "Listing Accuracy", value: 60 },
];

const alerts = [
  "Lead Alerts",
  "Review Alerts",
  "Monthly Performance Reports",
];

export default function SettingsPage() {

  const [facebookConnected,setFacebookConnected] = useState(false)
  const [instagramConnected,setInstagramConnected] = useState(false)

  function connectFacebook(){

    const appId = "959823293241317"

    const redirect = "http://localhost:5173/auth/facebook"

    const scope = "email,public_profile"

    window.location.href =
    `https://www.facebook.com/v18.0/dialog/oauth?client_id=${appId}&redirect_uri=${redirect}&scope=${scope}`

  }

  function connectInstagram(){

    connectFacebook()

  }

  return (
    <Box>

      {/* Tabs */}

      <Box
        sx={{
          display: "flex",
          alignItems: "flex-end",
          gap: 4,
          mb: 3,
          borderBottom: "1px solid #e5e7eb",
        }}
      >
        <Stack direction="row" spacing={3} sx={{ mt: 1 }}>
          <Typography
            variant="body2"
            sx={{
              pb: 1,
              borderBottom: "2px solid #2563eb",
              fontWeight: 600,
            }}
          >
            Account Settings
          </Typography>

          <Typography variant="body2" sx={{ pb: 1, color: "#6b7280" }}>
            Personal Info
          </Typography>

          <Typography variant="body2" sx={{ pb: 1, color: "#6b7280" }}>
            Team Management
          </Typography>

          <Typography variant="body2" sx={{ pb: 1, color: "#6b7280" }}>
            Integrations
          </Typography>
        </Stack>
      </Box>

      <Grid container spacing={3}>

        {/* LEFT PANEL */}

        <Grid item xs={12} md={3}>

          {/* Profile */}

          <Card elevation={0} sx={{ border:"1px solid #e5e7eb", mb:2 }}>
            <CardContent>

              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb:2 }}>

                <Avatar sx={{width:56,height:56,bgcolor:"#2563eb"}}>
                  RA
                </Avatar>

                <Box>
                  <Typography fontWeight={600}>Rahul Agarwal</Typography>
                  <Typography variant="caption" color="#6b7280">
                    Change
                  </Typography>
                </Box>

              </Stack>

              <Stack spacing={1.5}>
                <TextField label="Full Name" size="small" value="Rahul Agarwal" />
                <TextField label="Role" size="small" value="Admin" />
                <TextField label="Business" size="small" value="My Digital Store" />
                <TextField label="Phone" size="small" value="+91 98765 43210" />
              </Stack>

            </CardContent>
          </Card>

          {/* Menu */}

          <Card elevation={0} sx={{ border:"1px solid #e5e7eb" }}>
            <CardContent sx={{ p:0 }}>

              <Box sx={{ p:2, borderBottom:"1px solid #e5e7eb" }}>
                <Typography fontWeight={600}>
                  Billing Information
                </Typography>
              </Box>

              <List dense>

                <ListItemButton selected>
                  <ListItemIcon><SettingsIcon fontSize="small"/></ListItemIcon>
                  <ListItemText primary="Account Settings"/>
                </ListItemButton>

                <ListItemButton>
                  <ListItemIcon><PersonIcon fontSize="small"/></ListItemIcon>
                  <ListItemText primary="Personal Info"/>
                </ListItemButton>

                <ListItemButton>
                  <ListItemIcon><GroupIcon fontSize="small"/></ListItemIcon>
                  <ListItemText primary="Team Management"/>
                </ListItemButton>

                <ListItemButton>
                  <ListItemIcon><IntegrationInstructionsIcon fontSize="small"/></ListItemIcon>
                  <ListItemText primary="Integrations"/>
                </ListItemButton>

                <ListItemButton>
                  <ListItemIcon><CreditCardIcon fontSize="small"/></ListItemIcon>
                  <ListItemText primary="Plan"/>
                </ListItemButton>

              </List>

            </CardContent>
          </Card>

        </Grid>

        {/* RIGHT PANEL */}

        <Grid item xs={12} md={9}>
          <Grid container spacing={3}>

            {/* Integrations Section */}

            <Grid item xs={12}>
              <Card elevation={0} sx={{ border:"1px solid #e5e7eb" }}>
                <CardContent>

                  <Typography fontWeight={600} sx={{mb:2}}>
                    Social Media Integrations
                  </Typography>

                  <Stack spacing={2}>

                    {/* Facebook */}

                    <Box
                      sx={{
                        display:"flex",
                        justifyContent:"space-between",
                        alignItems:"center",
                        border:"1px solid #e5e7eb",
                        p:2,
                        borderRadius:2
                      }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <FacebookIcon sx={{color:"#1877F2"}}/>
                        <Typography>Facebook Pages</Typography>
                      </Stack>

                      {facebookConnected ? (
                        <Chip label="Connected" color="success"/>
                      ) : (
                        <Button
                          variant="contained"
                          sx={{bgcolor:"#1877F2"}}
                          onClick={connectFacebook}
                        >
                          Connect
                        </Button>
                      )}

                    </Box>

                    {/* Instagram */}

                    <Box
                      sx={{
                        display:"flex",
                        justifyContent:"space-between",
                        alignItems:"center",
                        border:"1px solid #e5e7eb",
                        p:2,
                        borderRadius:2
                      }}
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <InstagramIcon sx={{color:"#E1306C"}}/>
                        <Typography>Instagram Business</Typography>
                      </Stack>

                      {instagramConnected ? (
                        <Chip label="Connected" color="success"/>
                      ) : (
                        <Button
                          variant="contained"
                          sx={{bgcolor:"#E1306C"}}
                          onClick={connectInstagram}
                        >
                          Connect
                        </Button>
                      )}

                    </Box>

                  </Stack>

                </CardContent>
              </Card>
            </Grid>

          </Grid>
        </Grid>

      </Grid>
    </Box>
  );
}