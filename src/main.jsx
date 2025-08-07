import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import AuthProvider from "./AuthContext.jsx";
import { ThemeProvider, createTheme } from "@mui/material";
import "./index.css"

const theme = createTheme({
   palette: {
    primary: { main: "#5B21B6" },       
    secondary: { main: "#F59E0B" },     
    background: { default: "#F3F4F6" }  
  }
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);