import { useState } from "react";
import { TextField, Button, Box  } from "@mui/material";

export default function TodoForm({ onAdd }) {
  const [val, setVal] = useState("");
  const submit = () => {
    if (!val.trim()) return;
    onAdd(val.trim());
    setVal("");
  };

  return (
    <Box display="flex" gap={1} mb={2}>
      <TextField
        size="small"
        fullWidth
        label="New task"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
      />
      <Button variant="contained" onClick={submit}>
        Add
      </Button>
    </Box>
  );
}