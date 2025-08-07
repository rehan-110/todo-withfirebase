import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db, auth } from "../Firebase";
import { doc, getDoc, setDoc , collection } from "firebase/firestore";
import { Container, TextField, Button, Typography, Paper, Box } from "@mui/material";

export default function EditTodo() {
  const { id } = useParams(); 
  const nav = useNavigate();
  const [title, setTitle] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (id !== "new") {
      getDoc(doc(db, "todos", id)).then((snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setTitle(data.title);
          setDone(data.done);
        }
      });
    }
  }, [id]);

  const save = async () => {
    const data = { title, done, uid: auth.currentUser.uid };
    if (id === "new") {
      await setDoc(doc(collection(db, "todos")), data);
    } else {
      await setDoc(doc(db, "todos", id), data);
    }
    nav("/");
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ p: 3, mt: 4 }}>
        <Typography variant="h5" mb={2} color="primary">
          {id === "new" ? "Create Todo" : "Edit Todo"}
        </Typography>
        <TextField
          fullWidth
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          margin="normal"
        />
        <Box mt={2}>
          <Button variant="contained" onClick={save}>
            Save
          </Button>
          <Button sx={{ ml: 2 }} onClick={() => nav("/")}>
            Cancel
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}