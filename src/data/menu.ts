import type { MenuSection } from "./types";

export const MENU: MenuSection[] = [
  {
    h: "Writing",
    items: [
      ["All posts", "all"],
      ["Build logs", "log"],
      ["Notes", "note"],
      ["Ideas", "idea"],
      ["Notebook", "notebook"],
    ],
  },
  {
    h: "Projects",
    items: [
      ["DigiBraille", "digibraille"],
      ["T-Tech Studio", "ttech"],
      ["Chichewa TTS", "tts"],
      ["T-Tech Website", "ttech-web"],
      ["Fuel app", "fuel"],
      ["Camera companion", "camera"],
      ["Study app", "study"],
      ["Symbiote AI", "symbiote"],
    ],
  },
];
