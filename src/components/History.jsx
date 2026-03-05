import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, List, ListItem, ListItemText, Button } from "@mui/material";

export default function History() {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem("weatherHistory")) || [];
    setHistory(savedHistory);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("weatherHistory");
    setHistory([]);
  };

  return (
    <Card sx={{ minWidth: 300, p: 2 }}>
      <CardContent>

        <Typography variant="h6" gutterBottom>
          Search History
        </Typography>

        <List>
          {history.length === 0 ? (
            <Typography variant="body2">No search history</Typography>
          ) : (
            history.map((city, index) => (
              <ListItem key={index}>
                <ListItemText primary={city} />
              </ListItem>
            ))
          )}
        </List>

        {history.length > 0 && (
          <Button
            variant="outlined"
            color="error"
            size="small"
            onClick={clearHistory}
          >
            Clear History
          </Button>
        )}

      </CardContent>
    </Card>
  );
}