import { createSlice } from "@reduxjs/toolkit";
import type { NotesSliceType, NoteType, NewNoteType } from "../../types/NotesSliceType";

const createNoteId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const initialState: NotesSliceType = {
  notesList: [],
};

const NotesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNote: (state, action: { payload: NewNoteType }) => {
      const nextNote: NoteType = {
        id: createNoteId(),
        title: action.payload.title.trim(),
        description: action.payload.description.trim(),
      };
      state.notesList.push(nextNote);
    },
    deleteNote: (state, action: { payload: string }) => {
      state.notesList = state.notesList.filter((note) => note.id !== action.payload);
    },
  },
});

export const { addNote, deleteNote } = NotesSlice.actions;
export default NotesSlice.reducer;
