import NoteCard from "./NoteCard";

function NoteList({

    notes,
    loadNotes,
    setEditingNote

}) {

    return (

        <div className="note-list">

            <h2>Your Notes</h2>

            {
                notes.length === 0 ?

                    <p>No Notes Found</p>

                    :

                    notes.map((note) => (

                        <NoteCard

                            key={note.id}

                            note={note}

                            loadNotes={loadNotes}

                            setEditingNote={setEditingNote}

                        />

                    ))
            }

        </div>

    );

}

export default NoteList;