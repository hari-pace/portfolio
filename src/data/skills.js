import ReactLogo from "../assets/img/react-black.svg";
import HTML    from "../assets/img/html-black.svg";
import JS      from "../assets/img/js-black.svg";
import TS      from "../assets/img/typescript.svg";
import CSS     from "../assets/img/CSS.svg";
import Tailwind from "../assets/img/tailwind.svg";
import Node    from "../assets/img/node.svg";
import Express from "../assets/img/express.svg";
import Postgres from "../assets/img/postgresql.svg";
import MongoDB  from "../assets/img/mongodb.svg";
import MySQL   from "../assets/img/mysql.svg";
import Firebase from "../assets/img/firebase.svg";
import Dart    from "../assets/img/dart.svg";
import Flutter from "../assets/img/flutter.svg";
import NextJS  from "../assets/img/nextjs.svg";

export const FRONTEND = [
  { name: "HTML5",       icon: HTML, dark: "#ff6a3d", light: "#c2410c" },
  { name: "CSS3",        icon: CSS, dark: "#3da5ff", light: "#1572b6" },
  { name: "JavaScript",  icon: JS, dark: "#f7df1e", light: "#a16207" },
  { name: "TypeScript",  icon: TS, dark: "#4d9fff", light: "#2563b0" },
  { name: "React.js",    icon: ReactLogo, dark: "#61dafb", light: "#0e7490" },
  { name: "Next.js",     icon: NextJS, dark: "#ffffff", light: "#000000" },
  { name: "TailwindCSS", icon: Tailwind, dark: "#38bdf8", light: "#0369a1" },
  { name: "Dart",        icon: Dart, dark: "#2dd4bf", light: "#0f766e" },
  { name: "Flutter",     icon: Flutter, dark: "#54c5f8", light: "#02569b" },
];

export const BACKEND = [
  { name: "Node.js",    icon: Node, dark: "#7ccf4b", light: "#2f6f2d" },
  { name: "Express.js", icon: Express, dark: "#e2e8f0", light: "#334155" },
  { name: "Firebase",   icon: Firebase, dark: "#ffca28", light: "#c2410c" },
];

export const DATABASES = [
  { name: "MySQL",      icon: MySQL, dark: "#5eb7e0", light: "#00618a" },
  { name: "PostgreSQL", icon: Postgres, dark: "#8ab4f8", light: "#336791" },
  { name: "MongoDB",    icon: MongoDB, dark: "#47d667", light: "#116932" },
];

/** CSS custom properties that give an element its icon mask and brand colours. */
export const brandVars = ({ icon, dark, light }) => ({
  "--icon": `url("${icon}")`,
  "--brand-dark": dark,
  "--brand-light": light,
});
