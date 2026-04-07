export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  tag: string;
}

export type NoteTag = "Todo" | "Work" | "Personal" | "Meeting" | "Shopping";

export const noteTags: NoteTag[] = [
  "Todo",
  "Work",
  "Personal",
  "Meeting",
  "Shopping",
];

export const noteTagColors: Partial<Record<NoteTag, string>> = {
  Todo: "#aedfe8f7",
  Work: "#fbec95b6",
  Personal: "#fdb9a3c8",
  Meeting: "#b6a5cbaa",
  Shopping: "#97d2bcc7",
};

export const noteNotesColors: Partial<Record<NoteTag, string>> = {
  Todo: "#aedfe899",
  Work: "#fbeb9566",
  Personal: "#fdbaa366",
  Meeting: "#b6a5cb66",
  Shopping: "#97d2bc99",
};
