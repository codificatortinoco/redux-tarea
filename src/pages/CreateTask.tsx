import { useState } from "react";
import type { FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NotesInfo } from "../components/NotesInfo";
import { addNote, deleteNote } from "../store/slices/NotesSlice";
import type { NoteType } from "../types/NotesSliceType";
import type { AppDispatch, RootState } from "../types/storeType";
export const NotesPage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const notes = useSelector((state: RootState) => state.notesReducer.notesList);

  const handleAddNote = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle && !trimmedDescription) return;

    dispatch(addNote({ title: trimmedTitle, description: trimmedDescription }));
    setTitle("");
    setDescription("");
  };

  return (
    <main className="notesLayout">
      <NotesInfo />

      <section className="notesMain">
        <h1>Notes</h1>

        <form className="notesForm" onSubmit={handleAddNote}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit">Add Note</button>
        </form>

        <div className="notesList">
          {notes.length === 0 ? (
            <p>No notes yet.</p>
          ) : (
            notes.map((note: NoteType) => (
              <article key={note.id} className="noteCard">
                <header className="noteHeader">
                  <h3 className="noteTitle">{note.title || "(No title)"}</h3>
                  <button type="button" onClick={() => dispatch(deleteNote(note.id))}>
                    Delete
                  </button>
                </header>
                <p className="noteDescription">{note.description || "(No description)"}</p>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
};
