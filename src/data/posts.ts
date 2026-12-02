import type { Block, Post } from "./types";

const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}`;

/** Rough reading time: ~200 words a minute, never less than 2. */
function minutes(body: Block[]): number {
  const words = body
    .map((b) => {
      if (b.type === "p" || b.type === "h") return b.text;
      if (b.type === "ul") return b.items.join(" ");
      return "";
    })
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

function readable(p: Omit<Post, "m"> & { slug: string; body: Block[] }): Post {
  return { ...p, m: minutes(p.body) };
}

/* ------------------------------------------------------------------ */
/* New posts, written from the Obsidian vault and the TTECH repo.      */
/* To add one: copy a block below, change the text, keep the slug      */
/* unique. It shows up on the home page and opens at #/post/<slug>.    */
/* ------------------------------------------------------------------ */
const FROM_VAULT: Post[] = [
  readable({
    slug: "fuel-app",
    t: "Finding fuel before the queue finds you",
    tag: "fuel", l: "Fuel app", k: "log", d: "Nov 30", x: "Notes on an app that tells drivers where fuel is, how long the line is and what their chances are.", i: "fuel",
    body: [
      { type: "p", text: "The Fuel app is about information. A driver should be able to open one screen and know which stations have fuel, roughly how long the queue is, and how likely it is that they will get fuel if they drive there now. A station manager should be able to post the same facts in a few taps." },
      { type: "h", text: "What done looks like" },
      { type: "ul", items: [
        "A station manager can update fuel status.",
        "A driver can see which stations have fuel and estimate the line.",
        "The app projects the chance of finding fuel, what fuel is coming to the station, and when.",
      ] },
      { type: "h", text: "Queues from phones, not satellites" },
      { type: "p", text: "My first idea was satellite pictures. I dropped it on 30 November: free imagery cannot resolve individual cars and it is not live. Phones near a station can do the job instead, a bit like Waze for fuel queues. A phone only counts as “in the queue” when it is on the mapped approach road, crawling at under about 5 km/h, staying there for many minutes, and moving toward the pump." },
      { type: "p", text: "From that I can work out queue length (the distance of the furthest queued phone divided by about 6–7 m per car) and wait time (cars ahead divided by cars finishing per hour). The app should also show a confidence figure, because early on it will only see the people who installed it." },
      { type: "h", text: "Other signals" },
      { type: "ul", items: [
        "Supply: tanker movements, fuel authority announcements, time since the last delivery.",
        "Station: manager posts, and mobile-money volume as a proxy for fuel sold.",
        "Demand: payday and month-end spikes, rain, sudden jumps in app opens.",
        "Crowd reports: a “did you get fuel?” button after each trip is the most important one, because it gives the model real answers to learn from.",
      ] },
      { type: "h", text: "Risks I am watching" },
      { type: "p", text: "Location data needs consent, so I will collect only what is needed. The plan is to start in one area, Blantyre, to get enough phones in the same place for the numbers to mean something." },
      { type: "p", text: "Status: still in requirements. Next step is to list exactly what a station manager must post, then decide which signals make it into version 1." },
    ],
  }),
  readable({
    slug: "ttech-website",
    t: "Building the T-Tech website",
    tag: "ttech-web", l: "T-Tech Website", k: "log", d: "Nov 28", x: "A mobile-friendly site that turns visitors into quote requests, and gives staff one place to run the job.", i: "print",
    body: [
      { type: "p", text: "T-Tech is a print shop. The goal of the website is simple: turn visitors into quote requests, and give the staff one clear place to manage quotes, payments, artwork, production and customer updates." },
      { type: "img", src: img("ttech-truck.webp"), alt: "A delivery truck wrapped in printed branding", caption: "Work the shop has already printed. The site has to do this justice." },
      { type: "h", text: "The journey the site has to support" },
      { type: "ul", items: [
        "A customer asks for a quote, receives it and accepts it.",
        "They pay the 50% deposit and upload proof of payment.",
        "Staff approve the payment, review the artwork and update the job status.",
        "The customer can track the order the whole way through.",
      ] },
      { type: "p", text: "The launch is considered done when 15 practice orders pass the acceptance tests. Things like automatic connection to the T-Tech Studio desktop app, online checkout and company accounts are deliberately left for a later phase so they cannot block the launch." },
      { type: "h", text: "How the design is going" },
      { type: "p", text: "The first UI sample is a calm, editorial look built with React and Tailwind. In the first review I kept the Home page (about 90% liked) and the Get a Quote page, and dropped the Sample Quote page. Notes for the next round:" },
      { type: "ul", items: [
        "Work in dark mode and look for a better colour palette.",
        "Make each section change visibly, with a different colour, pattern or animation.",
        "Let the headline and the carousel fill one full laptop screen.",
        "Voice recordings should sit on the right and expand left, with no scroll bar.",
      ] },
      { type: "imgs", items: [
        { src: img("ttech-ui-home.webp"), alt: "Desktop home page of the first T-Tech UI sample", caption: "First UI sample, desktop. Placeholder content." },
        { src: img("ttech-ui-mobile.webp"), alt: "Mobile home page of the first T-Tech UI sample", caption: "Same sample on a phone." },
      ] },
      { type: "h", text: "The build" },
      { type: "p", text: "The site is React with Vite and Tailwind. Real product photos and four promo flyers are now on the home page, and each flyer opens the quote flow with that product already chosen." },
      { type: "imgs", items: [
        { src: img("ttech-sign.webp"), alt: "A printed shop sign for a hardware business", caption: "Signage." },
        { src: img("ttech-stage.webp"), alt: "A printed stage backdrop with Christmas trees and a red carpet", caption: "Stage backdrop." },
        { src: img("ttech-cards.webp"), alt: "PVC cards and printed lanyards", caption: "ID cards and lanyards." },
      ] },
      { type: "h", text: "One lesson from deployment" },
      { type: "p", text: "A deploy on Vercel failed with “vite: Permission denied”. The cause was not the website code. A commit had added the entire node_modules folder to git, and the host could not run the tools inside it. The fix was a .gitignore and removing node_modules from tracking. Every repo I start now gets a .gitignore in the first commit." },
      { type: "link", href: "https://github.com/Prince-Wayne13/TTECH-WEBSITE", text: "TTECH-WEBSITE on GitHub" },
    ],
  }),
  readable({
    slug: "camera-companion",
    t: "A camera that learns how I work",
    tag: "camera", l: "Camera companion", k: "log", d: "Nov 30", x: "A local program that reads gestures and voice, knows my face, and keeps an honest record of how I work.", i: "camera",
    body: [
      { type: "p", text: "The Camera companion uses the laptop camera and microphone to do four things: control the screen with hand gestures and simple voice commands, recognise my face for a lock and unlock convenience, notice how I work, and collect data for a future personality model." },
      { type: "h", text: "The rules I set first" },
      { type: "ul", items: [
        "Everything runs on my laptop, offline.",
        "No video or images are saved by default.",
        "Every threshold can be changed while it runs.",
        "A kill switch is always available.",
      ] },
      { type: "h", text: "Gestures" },
      { type: "p", text: "Hand tracking gives 21 points per hand. Pointing moves the cursor, a pinch clicks, two fingers scroll, an open palm pauses and a fist disarms it. It must be armed with a gesture first, so it never acts by accident, and a dry-run mode shows what it would do without doing it." },
      { type: "h", text: "Face recognition, and its honest limit" },
      { type: "p", text: "It stores only numeric face embeddings, not photos. It can lock the screen when I leave or when an unknown face appears, and it ignores gestures from anyone else. But a normal webcam cannot tell a real face from a photo of one, so this is a convenience and never security. It must not replace my password." },
      { type: "h", text: "Work awareness" },
      { type: "p", text: "From the camera: whether I am present, head pose, posture, blink rate as a tiredness signal. From the laptop: the active app, idle time, and keyboard and mouse activity counts. Counts only, never what I type. The output is a daily summary of focus periods, breaks, long sitting and app time." },
      { type: "p", text: "After about two weeks and roughly 30 labelled work blocks, it should be able to show my best hours and my fatigue pattern. The stack is Python, OpenCV and MediaPipe, with Vosk for offline voice. Status: idea only. First task is to prove the camera and hand-tracking loop works on my laptop." },
    ],
  }),
  readable({
    slug: "study-app",
    t: "A PDF reader that sees how I study",
    tag: "study", l: "Study app", k: "log", d: "Nov 30", x: "A reader that tracks how I study, schedules revision and breaks, and quizzes me from my own material.", i: "book",
    body: [
      { type: "p", text: "Most of my studying happens inside PDFs. The Study app is a PDF reader that records how I read, tells me what to revise and when, answers questions about the material, and tests me." },
      { type: "h", text: "What it records" },
      { type: "ul", items: [
        "Time on each page, and when I go back to a page.",
        "Highlights and notes.",
        "Quiz answers, with how long each took.",
        "Breaks, and how I felt: a quick energy and understanding check-in.",
      ] },
      { type: "h", text: "Working with the Camera companion" },
      { type: "p", text: "The two programs share one event stream. Neither needs the other. With only the reader I get reading stats, with only the camera I get work stats, and together I can ask the real question: how well did I actually study this page, and what state was I in?" },
      { type: "h", text: "What that makes possible" },
      { type: "ul", items: [
        "Difficulty detection: a page that takes three times my usual time, or gets re-read, is marked hard and added to revision.",
        "Best study conditions: after a few weeks it can tell me which subjects stick in short morning blocks, and when my focus drops.",
        "A spaced revision schedule for the hard pages.",
        "Mock tests made from my own notes, with the result recorded.",
      ] },
      { type: "p", text: "It is offline-first and private. My PDFs never leave my machine, and the AI helper runs locally through Ollama. Status: idea only. Next step is to define the study events and how the app talks to the camera." },
    ],
  }),
  readable({
    slug: "symbiote-ai",
    t: "Symbiote: an AI that lives in a folder",
    tag: "symbiote", l: "Symbiote AI", k: "log", d: "Nov 30", x: "Drop it in a folder and it learns the place: what is there, how it connects, and how to answer questions about it.", i: "chip",
    body: [
      { type: "p", text: "Symbiote is a planning-stage project with one idea: you drop it in any folder, and it scans the place, summarises what it finds and builds a map. Over time it builds a living memory of that place, and it can answer questions about it." },
      { type: "h", text: "The pipeline" },
      { type: "ul", items: [
        "Setup, once and online: install Ollama, pull a model and an embedding model, create a profile.",
        "Place it: scan, read, summarise, embed, build a graph of connections, write a map.",
        "Daily and offline: a watcher notices changes, and memory strengthens, decays and spreads as I use it. If I correct it, the wrong path gets weaker and the right one stronger.",
        "Catch-up, later: replay the event log, let a stronger model review the mistakes, and fine-tune on a free cloud GPU.",
      ] },
      { type: "h", text: "Version 1 is deliberately small" },
      { type: "p", text: "It is read-only: it observes and does not change files. It has a command-line interface only. Anything that deletes, sends or buys needs approval, and wandering the open internet by itself is out of scope." },
      { type: "p", text: "Everything in the stack is free and runs offline after setup: Python, Ollama, SQLite, watchdog, typer and pydantic. It shares an event format with the Study app and the Camera companion, so the three can eventually feed each other." },
    ],
  }),
  readable({
    slug: "rain-wind-power",
    t: "Can rain and wind charge a phone?",
    tag: "idea", l: "Idea", k: "note", d: "Nov 25", x: "A half-formed idea for a small turbine that uses both, and the questions I need to answer first.", i: "bolt",
    body: [
      { type: "p", text: "This one is not a project yet, only a question I keep coming back to. Could a small turbine run on rain water and wind together, to generate enough simple electricity to charge phones and laptops? And could I design it?" },
      { type: "h", text: "What I do not know yet" },
      { type: "ul", items: [
        "How do you combine wind and water in one design?",
        "Where does the water come from, and does it use the same mechanism as an idea I had in secondary school?",
        "Would a pressure difference work, and to what extent?",
        "What is the maximum height that still gives enough force, while leaving enough to pull the water back up?",
      ] },
      { type: "p", text: "I think I need to study mechanical science first, to understand how a design can get the most force out of a free or semi-free space. That is the plan: study, then come back and see which of these questions survive." },
    ],
  }),
  readable({
    slug: "journal-not-a-feed",
    t: "Why this blog is a journal, not a feed",
    tag: "blog", l: "Prince blog", k: "note", d: "Nov 25", x: "The first decision for this site: a personal journal and portfolio, not a social network.", i: "leaf",
    body: [
      { type: "p", text: "I wrote a long list of things this site could become: community posts, a weekly picture wall, private rooms, maps, games, a 3D intro. Then I made one decision that cleared the rest: this is a personal journal-portfolio, not a social network. It should show what I do, learn, enjoy and think about, and feel personal and playful." },
      { type: "h", text: "The first version" },
      { type: "ul", items: [
        "A personal profile and portfolio.",
        "Learning and project entries.",
        "Goals with progress meters.",
        "A productivity calendar.",
        "Public, member and private visibility.",
      ] },
      { type: "p", text: "Everything social stays in later phases. If the first version cannot stand without comments and games, it is not ready to build them." },
      { type: "h", text: "Two ideas I like" },
      { type: "ul", items: [
        "A career toggle: one click hides the playful parts and shows a clean timeline, so the same site works for employers or scholarship applications.",
        "A time capsule: write an entry now that unlocks on a future date.",
      ] },
      { type: "p", text: "Open questions: what the first platform is, what must be private by default, and what the smallest useful calendar and goals experience looks like." },
    ],
  }),
  readable({
    slug: "fault-detection-testing",
    t: "Testing my own fault-detection dashboard",
    tag: "school", l: "Coursework", k: "log", d: "Oct 27", x: "A software engineering project: sensor data, machine status, and the bugs I found by using it.", i: "term",
    body: [
      { type: "p", text: "For my software engineering course I worked on an industrial fault detection system for sensor networks. It is a Flask back end with a React dashboard, live updates so readings arrive without refreshing, and a status model that goes from threshold checks, to a ten-second trend check, to a logistic regression classifier. Passwords are hashed with bcrypt." },
      { type: "p", text: "The requirements document had 64 requirements, and I checked that every one had a place in the build plan before writing code." },
      { type: "h", text: "What testing it showed me" },
      { type: "ul", items: [
        "When the connection is off, the cards still looked like they were updating. If there is no connection there is no data, and the screen should say so.",
        "A machine marked as under maintenance was still receiving data.",
        "The limits register assumed every motor has the same parameters. It has to be set machine by machine.",
        "The password rule said 8 or more characters, but the form enforced 15.",
        "Logs should be admin-only, and acknowledgements need to be logged too.",
      ] },
      { type: "h", text: "The method that came out of it" },
      { type: "p", text: "Two mistakes kept repeating: forgetting a major back-end flow, and designing UI whose back-end impact I only found late. So I now plan the whole system thinly first, then build in slices, one user journey at a time from start to finish. Each slice starts with the API contract, builds the back end against it, builds the UI against a stub of fake data, then swaps the stub for the real thing." },
    ],
  }),
  readable({
    slug: "problems-worth-solving",
    t: "Why we miss the problems worth solving",
    tag: "engineering", l: "Engineering", k: "note", d: "Nov 20", x: "Notes from a speech I prepared for the Malawi Engineering Institution.", i: "doc",
    body: [
      { type: "p", text: "Engineers are trained to build. That is also why we often miss what is worth building. These are the reasons I wrote down for a speech to the Malawi Engineering Institution." },
      { type: "ul", items: [
        "We get used to problems. We accept everyday challenges as normal instead of asking how they could be better.",
        "We look for inventions instead of problems. We start from what the technology can do, not from what someone needs.",
        "We focus on big problems and overlook the small, everyday ones that lead to good ideas.",
        "We do not observe people closely enough to see their daily struggles.",
        "We assume long-standing problems cannot be solved.",
        "We build without understanding the users: their needs, limits and experience.",
        "We jump to conclusions without researching the cause or the solutions that already exist.",
        "We fear failure, so we avoid hard problems.",
      ] },
      { type: "p", text: "Most of my own projects start from one of the small ones: a queue at a petrol station, a print shop that quotes by phone, a student who cannot tell which pages were hard." },
    ],
  }),
];

/* ------------------------------------------------------------------ */
/* The original six posts, unchanged.                                  */
/* ------------------------------------------------------------------ */
const ORIGINAL: Post[] = [
  { t: "Designing a low-cost Braille notetaker", tag: "digibraille", l: "DigiBraille", k: "log", d: "Nov 24", m: 6, x: "Why the first prototype is built around cost, and the trade-offs along the way.", i: "dots" },
  { t: "Keeping a print shop app in sync", tag: "ttech", l: "T-Tech Studio", k: "log", d: "Nov 18", m: 8, x: "Notes on making one desktop app behave the same on every shop computer.", i: "print" },
  { t: "Teaching a computer to speak Chichewa", tag: "tts", l: "Chichewa TTS", k: "log", d: "Nov 09", m: 7, x: "First steps toward a voice that works without an internet connection.", i: "wave" },
  { t: "My notes system, explained simply", tag: "note", l: "Note", k: "note", d: "Oct 30", m: 4, x: "How the vault is organised so ideas turn into finished work.", i: "doc" },
  { t: "What I learned from a first circuit board", tag: "note", l: "Note", k: "note", d: "Oct 21", m: 5, x: "Small mistakes, quick fixes and what I would do differently next time.", i: "chip" },
  { t: "A week of building in the open", tag: "log", l: "Build log", k: "log", d: "Oct 12", m: 3, x: "What shipped, what broke and what is next on the list.", i: "term" },
];

export const POSTS: Post[] = [...FROM_VAULT, ...ORIGINAL];
