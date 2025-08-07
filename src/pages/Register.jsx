import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../Firebase";
import { useNavigate, Link } from "react-router-dom";
import { Button, TextField, Paper, Typography, Box } from "@mui/material";

export default function Register() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const nav = useNavigate();

  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, pass);
      nav("/");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <Box display="flex" justifyContent="center" mt={10}>
      <Paper elevation={4} sx={{ p: 4, width: 300, textAlign: "center" }}>
        <Typography variant="h5" mb={2} color="secondary">
          Register
        </Typography>
        <TextField fullWidth label="Email" value={email} onChange={(e) => setEmail(e.target.value)} margin="dense" />
        <TextField fullWidth label="Password" type="password" value={pass} onChange={(e) => setPass(e.target.value)} margin="dense" />
        <Button fullWidth variant="contained" color="secondary" sx={{ mt: 2 }} onClick={register}>
          Create Account
        </Button>
        <Typography mt={2}>
          Already have account? <Link to="/login">Login</Link>
        </Typography>
      </Paper>
    </Box>
  );
}