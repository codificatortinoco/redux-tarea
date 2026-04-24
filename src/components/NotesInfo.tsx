import { useSelector } from "react-redux";
import type { RootState } from "../types/storeType";

export const NotesInfo = () => {
  const notes = useSelector((state: RootState) => state.notesReducer.notesList);
  const totalNotes = notes.length;
  const lastNote = totalNotes > 0 ? notes[totalNotes - 1] : null;

  return (
    <aside className="notesInfo">
      <h2>Notes</h2>
      <p>Total notes: {totalNotes}</p>
      <p>
        Last note:{" "}
        {lastNote ? (
          <span>
            {lastNote.title || "(No title)"} {lastNote.description ? `— ${lastNote.description}` : ""}
          </span>
        ) : (
          <span>None yet</span>
        )}
      </p>
    </aside>
  );
};
