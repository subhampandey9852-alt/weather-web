import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

export default function WeatherCard({ result }) {

  
  if (!result || result.cod !== 200) {
    return null;
  }

  return (
    <Card sx={{ minWidth: 300, p: 2 }}>
      <CardContent>

        
        <Typography variant="h5" gutterBottom>
          {result.name}
        </Typography>

        
        <Typography variant="body1">
          🌡 Temperature: {result.main.temp} °C
        </Typography>

        
        <Typography variant="body1">
          ☁ Condition: {result.weather[0].description}
        </Typography>

      
        <Typography variant="body1">
          💧 Humidity: {result.main.humidity} %
        </Typography>

        
        <Typography variant="body1">
          🌬 Wind Speed: {result.wind.speed} m/s
        </Typography>

      </CardContent>
    </Card>
  );
}