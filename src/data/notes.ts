export interface Note {
  when: string;
  title: string;
  text: string;
  mood: string[];
}

export const NOTES: Note[] = [
  { when: "Sunday morning", title: "Slow Sunday notes", text: "A cup of tea, an open window and a few thoughts I did not want to lose.", mood: ["calm", "tea"] },
  { when: "This week", title: "Small wins", text: "Not every good day looks big. Here are the little things that made this week better.", mood: ["grateful", "weekly"] },
  { when: "Late evening", title: "Things I am reading", text: "Pages, ideas and quotes I keep coming back to when the house is quiet.", mood: ["books", "ideas"] },
];
