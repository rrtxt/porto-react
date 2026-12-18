import "@bruceblay/materia-ui/styles.css";
import "./materia.css";
import { useEffect, useState } from "react";
import {
  Badge,
  Button,
  CharacterCard,
  Command,
  CommandItem,
  Counter,
  Separator,
  SoundProvider,
  StatTable,
  Switch,
  Window,
} from "@bruceblay/materia-ui";
import portofolio from "../../data/portofolio.json";
import { readStorage, writeStorage } from "../../hooks/useUIMode";

const SECTIONS = [
  { value: "status", label: "Status" },
  { value: "experience", label: "Experience" },
  { value: "projects", label: "Projects" },
  { value: "contacts", label: "Contacts" },
  { value: "config", label: "Config" },
];

const THEMES = [
  { value: "classic", label: "Classic" },
  { value: "mako", label: "Mako" },
  { value: "crimson", label: "Crimson" },
  { value: "amethyst", label: "Amethyst" },
  { value: "midnight", label: "Midnight" },
  { value: "gold", label: "Gold" },
];

const CONTACTS = [
  { label: "Instagram", handle: "@rizfi_f", href: "https://www.instagram.com/rizfi_f/" },
  {
    label: "LinkedIn",
    handle: "Rizfi Ferdiansyah",
    href: "https://www.linkedin.com/in/rizfi-ferdiansyah-24909a220/",
  },
  { label: "GitHub", handle: "rrtxt", href: "https://github.com/rrtxt" },
];

const EQUIPMENT = [
  { label: "Weapon", value: "Golang" },
  { label: "Armor", value: "PostgreSQL" },
  { label: "Accessory", value: "PyTorch" },
];

const MATERIA = [
  "Golang",
  "Python",
  "PostgreSQL",
  "PyTorch",
  "TensorFlow",
  "C++",
  "Raylib",
  "LLMs",
];

const PROJECT_LINKS = [
  { key: "git", label: "GitHub" },
  { key: "url", label: "Live" },
  { key: "itchio", label: "Itch.io" },
  { key: "paper", label: "Paper" },
];

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

function openLink(href) {
  window.open(href, "_blank", "noopener,noreferrer");
}

function Hi({ children }) {
  return <span className="mako-yellow">{children}</span>;
}

function ScreenTitle({ children }) {
  return (
    <Window badge compact className="materia-screen-title">
      {children}
    </Window>
  );
}

function StatusScreen() {
  return (
    <div className="materia-stack">
      <ScreenTitle>Status</ScreenTitle>
      <Window>
        <CharacterCard
          className="materia-character"
          name="RIZFI"
          level={portofolio.experiences.length + portofolio.projects.length}
          hp={9999}
          maxHp={9999}
          mp={999}
          maxMp={999}
          expPercent={72}
          limitPercent={100}
          limitLevel={4}
          portrait={<img src="/image/my-picture.jpg" alt="Rizfi Ferdiansyah" />}
        />
      </Window>
      <Window>
        <div className="mako-label">Job</div>
        <h2 className="materia-heading">Software Engineer</h2>
        <Separator />
        <p className="materia-prose">
          Hi there, I&apos;m <Hi>RIZFI FERDIANSYAH</Hi>. Software Engineer with a
          strong foundation in backend development, cloud-based systems, and
          applied AI engineering. Experienced in building RESTful APIs and data
          pipelines using <Hi>Golang</Hi>, <Hi>Python</Hi>, and{" "}
          <Hi>PostgreSQL</Hi>, as well as developing computer vision and NLP
          applications using <Hi>PyTorch</Hi> and <Hi>TensorFlow</Hi>. Alongside
          backend and AI work, I am actively exploring game development by
          building game prototypes in <Hi>C++</Hi> with <Hi>Raylib</Hi> to
          understand how gameplay systems are structured. I am also deepening my
          knowledge in <Hi>Large Language Models (LLMs)</Hi> and interactive
          systems, with a strong interest in how software engineering principles
          can be applied across games, AI, and user-facing applications.
        </p>
      </Window>
      <div className="materia-split materia-split--even">
        <Window>
          <div className="mako-label">Equip</div>
          <StatTable
            rows={EQUIPMENT}
            className="materia-equip materia-equip--status"
            style={{ gap: 10 }}
          />
        </Window>
        <Window>
          <div className="mako-label">Materia</div>
          <div className="materia-orbs">
            {MATERIA.map((skill) => (
              <span key={skill} className="materia-orb-item">
                <span className="materia-orb" aria-hidden="true" />
                {skill}
              </span>
            ))}
          </div>
        </Window>
      </div>
    </div>
  );
}

function ExperienceScreen() {
  const [selected, setSelected] = useState("0");
  const experience = portofolio.experiences[Number(selected)];

  return (
    <div className="materia-stack">
      <ScreenTitle>Experience</ScreenTitle>
      <div className="materia-split">
        <Window className="materia-list-window">
          <Command
            aria-label="Experiences"
            value={selected}
            onValueChange={(value) => value != null && setSelected(value)}
          >
            {portofolio.experiences.map((exp, i) => (
              <CommandItem key={i} value={String(i)}>
                <span title={exp.role}>{exp.role}</span>
              </CommandItem>
            ))}
          </Command>
        </Window>
        <Window className="materia-detail">
          <div className="mako-label">{experience.timeline}</div>
          <h2 className="materia-heading">{experience.role}</h2>
          <div className="mako-yellow materia-subheading">{experience.place}</div>
          <Separator />
          <p className="materia-prose">{experience.intro}</p>
          <ul className="materia-prose materia-bullets">
            {experience.jobdesc.map((job, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: job }} />
            ))}
          </ul>
          <div className="materia-badges">
            {experience.skills.map((skill) => (
              <Badge key={skill} variant="cyan">
                {skill}
              </Badge>
            ))}
          </div>
        </Window>
      </div>
    </div>
  );
}

function ProjectsScreen() {
  const [selected, setSelected] = useState("0");
  const project = portofolio.projects[Number(selected)];
  const links = PROJECT_LINKS.filter((link) => project[link.key]);

  return (
    <div className="materia-stack">
      <ScreenTitle>Projects</ScreenTitle>
      <div className="materia-split">
        <Window className="materia-list-window">
          <Command
            aria-label="Projects"
            value={selected}
            onValueChange={(value) => value != null && setSelected(value)}
          >
            {portofolio.projects.map((proj, i) => (
              <CommandItem key={i} value={String(i)} quantity={proj.year}>
                <span title={proj.title}>{proj.title}</span>
              </CommandItem>
            ))}
          </Command>
        </Window>
        <Window className="materia-detail">
          <h2 className="materia-heading">{project.title}</h2>
          <div className="mako-label">{project.year}</div>
          {project.doc && (
            <div className="materia-shot">
              <img src={project.doc} alt={project.title} />
            </div>
          )}
          <p
            className="materia-prose"
            dangerouslySetInnerHTML={{ __html: project.desc }}
          />
          <Separator />
          <StatTable
            className="materia-equip"
            rows={[
              { label: "Role", value: project.role.join(", ") },
              { label: "Tech", value: project.tech.join(", ") },
            ]}
          />
          {links.length > 0 && (
            <div className="materia-actions">
              {links.map((link) => (
                <Button
                  key={link.key}
                  size="sm"
                  onClick={() => openLink(project[link.key])}
                >
                  {link.label}
                </Button>
              ))}
            </div>
          )}
        </Window>
      </div>
    </div>
  );
}

function ContactsScreen() {
  return (
    <div className="materia-stack">
      <ScreenTitle>Contacts</ScreenTitle>
      <Window>
        <ul className="materia-links">
          {CONTACTS.map((contact) => (
            <li key={contact.label}>
              <a href={contact.href} target="_blank" rel="noopener noreferrer">
                <span>{contact.label}</span>
                <span className="mako-muted">{contact.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </Window>
    </div>
  );
}

function ConfigScreen({ theme, onThemeChange, sound, onSoundChange, onModeChange }) {
  return (
    <div className="materia-stack">
      <ScreenTitle>Config</ScreenTitle>
      <Window>
        <div className="materia-config">
          <span className="mako-label--regular">UI Mode</span>
          <Switch
            aria-label="UI mode"
            checked
            offLabel="Normal"
            onLabel="Materia"
            onCheckedChange={(checked) => !checked && onModeChange("normal")}
          />
          <span className="mako-label--regular">Sound</span>
          <Switch
            aria-label="Sound"
            checked={sound}
            onCheckedChange={onSoundChange}
          />
          <span className="mako-label--regular">Window Color</span>
          <Command
            aria-label="Window color"
            orientation="horizontal"
            value={theme}
            onValueChange={(value) => value && onThemeChange(value)}
          >
            {THEMES.map((t) => (
              <CommandItem key={t.value} value={t.value}>
                {t.label}
              </CommandItem>
            ))}
          </Command>
        </div>
      </Window>
    </div>
  );
}

export default function MateriaPortfolio({ onModeChange }) {
  const [section, setSection] = useState("status");
  const [theme, setTheme] = useState(() => readStorage("porto-materia-theme") ?? "classic");
  const [sound, setSound] = useState(() => readStorage("porto-materia-sound") !== "off");
  const isWide = useMediaQuery("(min-width: 900px)");

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "classic") delete root.dataset.makoTheme;
    else root.dataset.makoTheme = theme;
    writeStorage("porto-materia-theme", theme);
    return () => delete root.dataset.makoTheme;
  }, [theme]);

  useEffect(() => {
    writeStorage("porto-materia-sound", sound ? "on" : "off");
  }, [sound]);

  function selectSection(value) {
    if (!value) return;
    setSection(value);
    if (!isWide) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <SoundProvider enabled={sound} onEnabledChange={setSound}>
      <div className="materia-mode">
        <aside className="materia-sidebar">
          <Window className="materia-menu">
            <Command
              aria-label="Main menu"
              orientation={isWide ? "vertical" : "horizontal"}
              value={section}
              onValueChange={selectSection}
            >
              {SECTIONS.map((s) => (
                <CommandItem key={s.value} value={s.value}>
                  {s.label}
                </CommandItem>
              ))}
            </Command>
          </Window>
          {isWide && (
            <>
              <Counter
                items={[
                  { label: "Projects", value: portofolio.projects.length },
                  { label: "Jobs", value: portofolio.experiences.length },
                ]}
              />
              <Window compact className="materia-location">
                <div className="mako-label">Location</div>
                <div>rrtxt&apos;s Portfolio</div>
              </Window>
            </>
          )}
        </aside>

        <main className="materia-main">
          {section === "status" && <StatusScreen />}
          {section === "experience" && <ExperienceScreen />}
          {section === "projects" && <ProjectsScreen />}
          {section === "contacts" && <ContactsScreen />}
          {section === "config" && (
            <ConfigScreen
              theme={theme}
              onThemeChange={setTheme}
              sound={sound}
              onSoundChange={setSound}
              onModeChange={onModeChange}
            />
          )}
        </main>
      </div>
    </SoundProvider>
  );
}
