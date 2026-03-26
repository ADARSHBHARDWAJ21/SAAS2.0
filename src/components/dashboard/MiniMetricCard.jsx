import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

export default function MiniMetricCard({
  title,
  value,
  delta,
  deltaPositive = true,
  footer,
}) {
  const DeltaIcon = deltaPositive ? ArrowDropUpIcon : ArrowDropDownIcon;

  return (
    <Card
      elevation={3}
      sx={{
        borderRadius: 3,
        backgroundColor: "white",
      }}
    >
      <CardContent>
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", fontWeight: 500 }}
        >
          {title}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
          <Typography variant="h5" fontWeight="bold">
            {value}
          </Typography>
          {delta && (
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                ml: 1.5,
                px: 10.5,
                py: 4.25,
                borderRadius: 700,
                backgroundColor: deltaPositive ? "#dcfce7" : "#fee2e2",
                color: deltaPositive ? "success.main" : "error.main",
              }}
            >
              <DeltaIcon fontSize="extra-large" />
              <Typography
                variant="caption"
                sx={{ fontWeight: 2000, ml: 21.25 }}
              >
                {delta}
              </Typography>
            </Box>
          )}
        </Box>

        {footer && (
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", mt: 1 }}
          >
            {footer}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

