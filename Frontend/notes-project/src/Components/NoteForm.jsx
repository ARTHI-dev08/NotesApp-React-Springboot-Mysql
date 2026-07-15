import { useEffect, useRef, useState } from "react";
import axios from "axios";

function NoteForm({

  loadNotes,
  editingNote,
  setEditingNote

}) {

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const titleRef = useRef(null);

  const BASE_URL = "http://localhost:8080/notes";

  useEffect(() => {

    if (editingNote) {

      setTitle(editingNote.title);

      setContent(editingNote.content);
    }

  }, [editingNote]);

  function handleSubmit() {

    const note = {
      title,
      content
    };

    if (editingNote) {

      axios
        .put(`${BASE_URL}/${editingNote.id}`, note)
        .then(() => {

          loadNotes();

          setEditingNote(null);

          setTitle("");

          setContent("");

          titleRef.current.focus();
        });

    } else {

      axios
        .post(BASE_URL, note)
        .then(() => {

          loadNotes();

          setTitle("");

          setContent("");

          titleRef.current.focus();
        });
    }
  }

  return (
    <div className="form-container">

      <h2>

        {editingNote ? "Update Note" : "Add Note"}

      </h2>

      <input
        ref={titleRef}
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        rows="5"
        placeholder="Enter Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button onClick={handleSubmit}>

        {editingNote ? "Update Note" : "Add Note"}

      </button>

    </div>
  );
}

export default NoteForm;