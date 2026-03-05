import React from "react";
import History from "../components/History";
import WeatherCard from "../components/WeatherCard";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  CssBaseline,
  Button,
  Avatar,
  TextField,
} from "@mui/material";
import { useEffect,useState} from "react";


export default function Dashboard() {
const[city,setCity]=useState("")
const[weather,setWeather]=useState(null)
const apiKey = "89c76dc210ea3cd61fc9103f2a335ae7";


const getWeather = async () => {
  if(!city){
    alert("enter  city name")
    return;
  }
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  );
  const data = await res.json();
  setWeather(data);


if (data.cod === 200) {
    const history = JSON.parse(localStorage.getItem("weatherHistory")) || [];

    if (!history.includes(city)) {
      history.unshift(city);
    }

    localStorage.setItem("weatherHistory", JSON.stringify(history));
  }

};




  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

     
      <AppBar position="fixed">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6">My Dashboard</Typography>
          <Avatar sx={{ bgcolor: "white", color: "black" }}>
            S
          </Avatar>
        </Toolbar>
      </AppBar>

      
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "#f1f5f9",
          p: 4,
          minHeight: "100vh",
        }}
      >
        
        <Toolbar />

        <Typography variant="h4" gutterBottom textAlign="center">
          Weather Forecast
        </Typography>

        
        <Box
          sx={{
            mt: 3,
            p: 3,
            bgcolor: "white",
            borderRadius: 3,
            boxShadow: 2,
          }}
        >
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            gap={3}
            flexWrap="wrap"
          >
            <Typography variant="h6">Search City</Typography>

            <TextField
              label="Enter city name"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              variant="outlined"
              size="small"
            />

            <Button variant="contained" onClick={getWeather}>
              Search
            </Button>
          </Box>
        </Box>

        
        <Box
          mt={4}
          display="flex"
          gap={3}
          flexWrap="wrap"
          justifyContent="center"
        >
         { weather && <WeatherCard result={weather}/>}
          <History />
        </Box>
      </Box>
    </Box>
  );
}