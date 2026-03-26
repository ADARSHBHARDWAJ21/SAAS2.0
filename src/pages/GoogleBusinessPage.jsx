import React from "react";
import { Box, Typography } from "@mui/material";

export default function GoogleBusinessPage() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 400,
      }}
    >
      <Typography variant="h4" fontWeight={600} sx={{ color: "#6b7280" }}>
        Coming Soon
      </Typography>
    </Box>
  );
}
