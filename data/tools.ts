export interface Project {
  id: string;
  name: string;
  description: string;
  website: string | null;
  github: string;
  featured: boolean;
  category: "Web App" | "Desktop Utility" | "Developer Tool";
  iconName:
    | "faceSmile"
    | "compress"
    | "qrcode"
    | "book"
    | "video"
    | "music"
    | "penNib"
    | "wandMagicSparkles"
    | "palette"
    | "filePdf"
    | "cube"
    | "clock"
    | "film";
}

export const projects: Project[] = [
  {
    id: "emoji-to-png",
    name: "Emoji to PNG",
    description: "A simple tool for converting emojis into PNG images.",
    website: "https://miubitz.github.io/imoji-to-png/",
    github: "https://github.com/MiuBitz/imoji-to-png",
    featured: true,
    category: "Web App",
    iconName: "faceSmile",
  },
  {
    id: "image-studio",
    name: "Image Studio",
    description: "Optimize, convert and resize WebP, PNG and JPEG images in your browser. Images stay on your device.",
    website: "https://miubitz.github.io/Image-Studio/",
    github: "https://github.com/MiuBitz/Image-Studio",
    featured: true,
    category: "Web App",
    iconName: "compress",
  },
  {
    id: "qr-maker",
    name: "QR Maker",
    description: "A lightweight tool for quickly creating QR codes.",
    website: "https://miubitz.github.io/QR-Maker/",
    github: "https://github.com/MiuBitz/QR-Maker",
    featured: true,
    category: "Web App",
    iconName: "qrcode",
  },
  {
    id: "daily-journal",
    name: "Daily Journal",
    description: "A minimal Windows tray app for structured daily Markdown journaling.",
    website: "https://miubitz.github.io/Daily-Journal/",
    github: "https://github.com/MiuBitz/Daily-Journal",
    featured: true,
    category: "Desktop Utility",
    iconName: "book",
  },
  {
    id: "recmi",
    name: "RecMi",
    description: "A minimal and lightweight screen recorder for Windows.",
    website: null,
    github: "https://github.com/MiuBitz/RecMi",
    featured: true,
    category: "Desktop Utility",
    iconName: "video",
  },
  {
    id: "ink-and-hue",
    name: "Ink & Hue",
    description: "Turn a vivid color into a muted illustration tone and copy the flat base color.",
    website: "https://miubitz.github.io/ink-and-hue/",
    github: "https://github.com/MiuBitz/ink-and-hue",
    featured: false,
    category: "Web App",
    iconName: "palette",
  },
  {
    id: "pdf-editor",
    name: "Simple PDF Editor",
    description: "Fill PDF forms visually in your browser with text, checkmarks, signatures and images.",
    website: "https://miubitz.github.io/pdf-editor-web/",
    github: "https://github.com/MiuBitz/pdf-editor-web",
    featured: false,
    category: "Web App",
    iconName: "filePdf",
  },
  {
    id: "web-3d-viewer",
    name: "Web 3D Viewer",
    description: "A fast, browser-based viewer for GLB, GLTF, FBX, OBJ and STL 3D models.",
    website: "https://miubitz.github.io/web-3d-viewer/",
    github: "https://github.com/MiuBitz/web-3d-viewer",
    featured: false,
    category: "Web App",
    iconName: "cube",
  },
  {
    id: "pomodoro-timer",
    name: "Pomodoro Timer",
    description: "A compact Windows Pomodoro widget that stays above your work. A little focus, a little rest.",
    website: "https://miubitz.github.io/PomodoroTimer/",
    github: "https://github.com/MiuBitz/PomodoroTimer",
    featured: false,
    category: "Desktop Utility",
    iconName: "clock",
  },
  {
    id: "my-film-diary",
    name: "My Film Diary",
    description: "A small Windows editor for your film diary. Remember what you watched and make a website you own.",
    website: "https://miubitz.github.io/Film-Diary-Editor/",
    github: "https://github.com/MiuBitz/Film-Diary-Editor",
    featured: false,
    category: "Desktop Utility",
    iconName: "film",
  },
  {
    id: "audio-library-browser",
    name: "Audio Library Browser",
    description: "A simple tool for browsing and managing an audio library.",
    website: null,
    github: "https://github.com/MiuBitz/AudioLibraryBrowser",
    featured: false,
    category: "Desktop Utility",
    iconName: "music",
  },
  {
    id: "diary-editor",
    name: "Diary Editor",
    description: "A Windows diary app with a built-in drawing workspace for illustrated journal entries.",
    website: null,
    github: "https://github.com/MiuBitz/Diary-Editor",
    featured: false,
    category: "Desktop Utility",
    iconName: "penNib",
  },
  {
    id: "button-forge",
    name: "ButtonForge",
    description: "Generate hover, pressed, focus, disabled and selected button states from one base color.",
    website: "https://miubitz.github.io/ButtonForge/",
    github: "https://github.com/MiuBitz/ButtonForge",
    featured: false,
    category: "Developer Tool",
    iconName: "wandMagicSparkles",
  },
];
