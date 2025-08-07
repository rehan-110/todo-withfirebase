import { useNavigate } from "react-router-dom";
import { Paper, ListItem, ListItemText, IconButton, Checkbox } from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

export default function TodoItem({ todo, onDelete }) {
  const nav = useNavigate();

  return (
    <Paper elevation={2} sx={{ mb: 1 }}>
      <ListItem
        secondaryAction={
          <>
            <IconButton onClick={() => nav(`/edit/${todo.id}`)}>
              <Edit />
            </IconButton>
            <IconButton onClick={() => onDelete(todo.id)}>
              <Delete />
            </IconButton>
          </>
        }
      >
       <Checkbox
  checked={todo.done}
  onChange={async () => {
    await import("../Firebase").then(({ db }) =>
      import("firebase/firestore").then(({ updateDoc, doc }) =>
        updateDoc(doc(db, "todos", todo.id), { done: !todo.done })
      )
    );
  }}
/>
        <ListItemText
          primary={todo.title}
          sx={{
            textDecoration: todo.done ? "line-through" : "none",
            opacity: todo.done ? 0.5 : 1
          }}
        />
      </ListItem>
    </Paper>
  );
}