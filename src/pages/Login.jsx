import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Firebase";
import { useNavigate, Link } from "react-router-dom";
import { Button, TextField, Paper, Typography, Box } from "@mui/material";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const nav = useNavigate();

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      nav("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <Box display="flex" justifyContent="center" mt={10}>
      <Paper elevation={4} sx={{ p: 4, width: 300, textAlign: "center" }}>
        <Typography variant="h5" mb={2} color="primary">
          Login
        </Typography>
        <TextField fullWidth label="Email" value={email} onChange={(e) => setEmail(e.target.value)} margin="dense" />
        <TextField fullWidth label="Password" type="password" value={pass} onChange={(e) => setPass(e.target.value)} margin="dense" />
        <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={login}>
          Sign In
        </Button>
        <Typography mt={2}>
          No account? <Link to="/register">Register</Link>
        </Typography>
      </Paper>
    </Box>
  );
}