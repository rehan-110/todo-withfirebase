import { useEffect, useState } from "react";
import { db, auth } from "../Firebase";
import { collection, onSnapshot, addDoc, deleteDoc, doc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { Button, Container, Typography, Box } from "@mui/material";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import TodoForm from "../components/TodoForm";
import TodoItem from "../components/TodoItem";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const nav = useNavigate();

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "todos"), (snap) => {
      setTodos(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    });
    return unsub;
  }, []);

  const addTodo = async (title) => {
    await addDoc(collection(db, "todos"), { title, done: false, uid: auth.currentUser.uid });
  };

  const delTodo = async (id) => {
    await deleteDoc(doc(db, "todos", id));
  };
  const deleteAll = async () => {
  const { deleteDoc, doc } = await import("firebase/firestore");
  const snap = await import("firebase/firestore").then(({ getDocs, query, collection }) =>
    getDocs(query(collection(db, "todos")))
  );
  snap.forEach(async (d) => {
    const data = d.data();
    if (data.uid === auth.currentUser.uid) {
      await deleteDoc(doc(db, "todos", d.id));
    }
  });
};

  const logout = () => {
    signOut(auth);
  };

  return (
    <Container maxWidth="sm">
      <Box display="flex" justifyContent="space-between" alignItems="center" my={2}>
  <Typography variant="h4" color="primary">
    My Todos
  </Typography>

  <Button
    color="error"
    onClick={logout}
    sx={{ mr: 1 }}
  >
    Logout
  </Button>
</Box>

<TodoForm onAdd={addTodo} />

<Button
  startIcon={<DeleteSweepIcon />}
  color="secondary"
  variant="outlined"
  onClick={deleteAll}
  sx={{ mb: 2 }}
>
  Delete All
</Button>

{todos
  .filter((t) => t.uid === auth.currentUser.uid)
  .map((t) => (
    <TodoItem key={t.id} todo={t} onDelete={delTodo} />
  ))}
    </Container>
  );
}