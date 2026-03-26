import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

export default function StatCard({
  title,
  value,
  helperText,
  icon,
  highlight,
}) {
  return (
    <Card
      elevation={highlight ? 8 : 3}
      sx={{
        width: "150%",
        height: 150,
        borderRadius: 4,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        background: highlight
          ? "linear-gradient(135deg,#2563eb,#1d4ed8)"
          : "#ffffff",
        color: highlight ? "white" : "inherit",
      }}
    >
      {/* Decorative Wave */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 90,
          opacity: highlight ? 0.35 : 0.08,
          background:
            "radial-gradient(circle at 50% 100%, #60a5fa, transparent 60%), radial-gradient(circle at 80% 100%, #2563eb, transparent 60%)",
        }}
      />

      <CardContent sx={{ position: "relative", width: "100%" }}>
        <Box display="flex" alignItems="center" gap={2}>
          {icon && (
            <Box
              sx={{
                width: 34,
                height: 44,
                borderRadius: "50%",
                background: highlight
                  ? "rgba(255,255,255,0.25)"
                  : "#ecfdf5",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {icon}
            </Box>
          )}

          <Box>
            <Typography
              variant="body2"
              sx={{ opacity: highlight ? 0.9 : 0.6, fontWeight: 500 }}
            >
              {title}
            </Typography>

            <Typography variant="h4" fontWeight="bold">
              {value}
            </Typography>

            {helperText && (
              <Typography
                variant="body2"
                sx={{ opacity: highlight ? 0.9 : 0.6 }}
              >
                {helperText}
              </Typography>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}