import axios from "axios";

function NoteCard({

    note,

    loadNotes,

    setEditingNote

}) {

    const BASE_URL = "http://localhost:8080/notes";

    function handleDelete() {

        axios

            .delete(`${BASE_URL}/${note.id}`)

            .then(() => {

                loadNotes();

            });

    }

    return (

        <div className="note-card">

            <h3>{note.title}</h3>

            <p>{note.content}</p>

            <div className="button-group">

                <button

                    onClick={() => setEditingNote(note)}

                >

                    Edit

                </button>

                <button

                    onClick={handleDelete}

                >

                    Delete

                </button>

            </div>

        </div>

    );

}

export default NoteCard;