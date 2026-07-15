import { useEffect, useState } from "react";
import axios from "axios";

import NoteForm from "./Components/NoteForm";
import NoteList from "./Components/NoteList";

import "./App.css";

function App() {

  const [notes, setNotes] = useState([]);

  const [search, setSearch] = useState("");

  const [editingNote, setEditingNote] = useState(null);

  const BASE_URL = "http://localhost:8080/notes";

  function loadNotes() {

    axios
      .get(BASE_URL)
      .then((response) => {
        setNotes(response.data);
      });
  }

  useEffect(() => {
    loadNotes();
  }, []);

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>📝 NotesHub</h1>

      <input
        type="text"
        placeholder="Search notes..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <NoteForm
        loadNotes={loadNotes}
        editingNote={editingNote}
        setEditingNote={setEditingNote}
      />

      <NoteList
        notes={filteredNotes}
        loadNotes={loadNotes}
        setEditingNote={setEditingNote}
      />

    </div>
  );
}

export default App;