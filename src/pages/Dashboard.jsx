import React from "react";
import { Box, Grid } from "@mui/material";
import StatCard from "../components/dashboard/StatCard";
import GrowthSnapshotCard from "../components/dashboard/GrowthSnapshotCard";
import MiniMetricCard from "../components/dashboard/MiniMetricCard";
import RecentLeadsTable from "../components/dashboard/RecentLeadsTable";
import CreateLeadForm from "../components/dashboard/CreateLeadForm";
const chartData = [
  { name: "Feb 1", leads: 20 },
  { name: "Feb 8", leads: 45 },
  { name: "Feb 12", leads: 75 },
  { name: "Feb 20", leads: 95 },
  { name: "Feb 28", leads: 120 }
];

export default function Dashboard() {
  return (
    <>
      <Grid container spacing={3}>
        {[
          {
            title: "Total Leads (This Month)",
            value: "265",
            helperText: "+12 this week",
            highlight: true,
          },
          {
            title: "Interested Leads",
            value: "87",
            helperText: "+8 this week",
          },
          {
            title: "Converted Leads",
            value: "34",
            helperText: "+5 this week",
          },
          {
            title: "Cost Per Lead",
            value: "₹157",
            helperText: "+9% this week",
          },
        ].map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item.title} sx={{ display: "flex" }}>
            <StatCard {...item} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} sx={{ mt: 0.5 }}>


        <Grid item xs={12}>
          <GrowthSnapshotCard data={chartData} />
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mt: 0.5 }}>
        <Grid item xs={12} md={4}>
          <MiniMetricCard
            title="Conversion Rate"
            value="12.8%"
            delta="+2%"
            deltaPositive
            footer="+2 this week"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MiniMetricCard
            title="Campaign Performance"
            value="₹147"
            delta="+12"
            deltaPositive
            footer="Meta Ads"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MiniMetricCard
            title="Cost per Lead"
            value="₹131"
            delta="-9%"
            deltaPositive={false}
            footer="Better than last week"
          />
        </Grid>
      </Grid>

      <Box sx={{ mt: 3 }}>
        <RecentLeadsTable
          rows={[
            {
              name: "Priya Sharma",
              phone: "914-4322-6667",
              interest: "Gym Membership",
              source: "Facebook Ad",
              status: "New",
              color: "primary",
            },
            {
              name: "Amit Verma",
              phone: "816-2230-9555",
              interest: "Coaching Enrollment",
              source: "Website Form",
              status: "Contacted",
              color: "success",
            },
            {
              name: "Rahul Joshi",
              phone: "848-3344-8337",
              interest: "Apartment Inquiry",
              source: "Google Search",
              status: "Follow-Up",
              color: "warning",
            },
          ]}
        />
      </Box>
    </>
  );
}