import { useState, useMemo, useCallback } from "react";
import {
  Calendar,
  MapPin,
  DollarSign,
  Image,
  Plus,
  Link2,
  ArrowRight,
  Lock,
  Megaphone,
  Save,
  Rocket,
  ImageIcon,
  LinkIcon,
  Speaker,
} from "lucide-react";
import { useCreateEvent } from "./hooks/useCreateEvent";

// Constants
const INITIAL_FORM_STATE = {
  name: "",
  phone: "",
  date: "",
  location: "",
  cost: "",
  description: "",
  capacity: "",
};

const STYLE_CLASSES = {
  inputField:
    "w-full bg-transparent text-white placeholder-white/60 outline-none",
  container: "bg-black/30 rounded-xl p-4",
  divider: "border-t border-white/20",
  button:
    "flex items-center gap-2 bg-gray-300/50 text-white/80 px-4 py-2 rounded-xl hover:bg-black/40 transition",
};

/**
 * Input field component with icon support
 * @param {Object} props
 * @param {React.ReactNode} props.icon - Icon to display
 * @param {string} props.placeholder - Input placeholder text
 * @param {Function} props.onChange - Change handler
 */
function Field({ icon, placeholder, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-white/70">{icon}</span>
      <input
        type="text"
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
        className={STYLE_CLASSES.inputField}
      />
    </div>
  );
}

/**
 * Action button component
 * @param {Object} props
 * @param {string} props.label - Button label
 * @param {Function} props.onClick - Click handler
 */
function ActionButton({ label, onClick }) {
  return (
    <button
      type="button"
      className={STYLE_CLASSES.button}
      onClick={onClick}
      aria-label={label}
    >
      <Plus size={16} />
      {label}
    </button>
  );
}

export default function App() {
  const [selectedIds, setSelectedIds] = useState([]);
  const [showText, setShowText] = useState(true);
  const [backgroundImage, setBackgroundImage] = useState("");
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM_STATE);

  const createEvent = useCreateEvent();
  const count = selectedIds.length;

  /**
   * Create event action array
   */
  const ACTIONS = useMemo(
    () => [
      {
        id: "capacity",
        label: "Add capacity",
        appearAfter: 0,
        render: () => (
          <div className={STYLE_CLASSES.container}>
            <Field
              icon={<Plus size={16} />}
              placeholder="Capacity"
              onChange={(v) => updateField("capacity", v)}
            />
          </div>
        ),
      },
      {
        id: "gallery",
        label: "Photo gallery",
        appearAfter: 0,
        render: () => (
          <div className={`${STYLE_CLASSES.container} flex flex-col gap-3`}>
            <div className="flex items-center gap-3">
              <span className="text-white/70">
                <Image size={16} />
              </span>
              <span className="text-white/80">Photo gallery</span>
            </div>
            <input
              type="file"
              multiple
              accept="image/*"
              className="w-full rounded-xl px-4 py-3 bg-black/30 text-white placeholder-white/70 outline-none"
              aria-label="Upload photos"
            />
          </div>
        ),
      },
      {
        id: "links",
        label: "Add link",
        appearAfter: 0,
        render: () => (
          <div className={STYLE_CLASSES.container}>
            <Field icon={<Link2 size={16} />} placeholder="Add a link" />
          </div>
        ),
      },
      {
        id: "privacy",
        label: "Privacy",
        appearAfter: 1,
        render: () => (
          <div className={STYLE_CLASSES.container}>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-white/70">
                <Lock size={16} />
              </span>
              <span className="text-white/80">Privacy</span>
            </div>
            <select
              className="w-full rounded-xl px-4 py-3 bg-black/30 text-white outline-none"
              aria-label="Select privacy setting"
            >
              <option value="public">Public</option>
              <option value="invite">Invite-only</option>
            </select>
          </div>
        ),
      },
      {
        id: "announcements",
        label: "Announcements",
        appearAfter: 2,
        render: () => (
          <div className={STYLE_CLASSES.container}>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-white/70">
                <Megaphone size={16} />
              </span>
              <span className="text-white/80">Announcements</span>
            </div>
            <textarea
              rows={3}
              placeholder="Share announcements"
              className="w-full rounded-xl px-4 py-3 bg-black/30 text-white placeholder-white/70 outline-none resize-none"
              aria-label="Event announcements"
            />
          </div>
        ),
      },
    ],
    []
  );

  const visibleActions = useMemo(
    () =>
      ACTIONS.filter(
        (a) => a.appearAfter <= count && !selectedIds.includes(a.id)
      ),
    [ACTIONS, count, selectedIds]
  );

  /**
   * Handle action selection
   */
  const handleSelect = useCallback((id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  /**
   * Update form field
   */
  const updateField = useCallback((key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
  }, []);

  /**
   * Handle file upload for background image
   */
  const handleFileUpload = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imageUrl = event.target?.result;
        const panel = document.getElementById("leftPanel");
        if (panel && typeof imageUrl === "string") {
          panel.style.backgroundImage = `url(${imageUrl})`;
          panel.style.backgroundSize = "cover";
          panel.style.backgroundPosition = "center";
          panel.style.backgroundRepeat = "no-repeat";
          setBackgroundImage(imageUrl);
          setShowText(false);
        }
      } catch (error) {
        console.error("Error loading image:", error);
      }
    };
    reader.onerror = () => {
      console.error("Error reading file");
    };
    reader.readAsDataURL(file);
  }, []);

  /**
   * Handle form submission
   */
  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      try {
        await createEvent(form);
        setSaved(true);
      } catch (error) {
        console.error("Error creating event:", error);
      }
    },
    [form, createEvent]
  );

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative backdrop-blur-md"
      style={{
        backgroundImage: backgroundImage
          ? `url(${backgroundImage})`
          : "linear-gradient(to bottom, rgb(244, 194, 231), rgb(216, 180, 254), rgb(99, 102, 241))",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 backdrop-blur-lg bg-gradient-to-b from-pink-300/30 via-purple-300/30 to-indigo-500/30 pointer-events-none" />
      {/* NAVBAR */}
      <nav className="fixed top-0 inset-x-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center">
            <span className="text-white text-2xl font-semibold">
              let's hang
            </span>
          </div>
        </div>
      </nav>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-6xl mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10"
      >
        {/* LEFT PANEL */}
        <div className="flex flex-col gap-4">
          <section
            id="leftPanel"
            className="relative aspect-square bg-linear-to-br from-pink-400 to-purple-400 rounded-3xl p-6 flex flex-col justify-between shadow-xl bg-cover bg-center bg-no-repeat cursor-pointer transition-opacity hover:opacity-90"
            onClick={() => document.getElementById("fileInput").click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                document.getElementById("fileInput").click();
              }
            }}
            aria-label="Click to change background image"
          >
            <div className="flex-1 flex items-center justify-center">
              {showText && (
                <h1 className="text-white text-6xl md:text-7xl font-extrabold leading-tight tracking-tight text-center">
                  YOU'RE
                  <br />
                  INVITED
                </h1>
              )}
            </div>
          </section>

          <button
            type="button"
            className="bg-white/20 hover:bg-white/30 text-white rounded-xl py-3 flex items-center justify-center gap-2 transition"
            onClick={() => document.getElementById("fileInput").click()}
          >
            <Image size={18} />
            Change background
          </button>
          <input
            type="file"
            id="fileInput"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleFileUpload}
            aria-label="Upload background image"
          />
        </div>
        {/* RIGHT PANEL */}
        <section className="bg-black/0 rounded-3xl pb-6 px-6 flex flex-col gap-4">
          {/* EVENT NAME */}
          <input
            type="text"
            placeholder="Name your event"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full text-4xl font-semibold bg-transparent text-white placeholder-white/60 outline-none"
          />
          {/* PHONE */}
          <div className="bg-black/30 rounded-xl flex flex-row items-center gap-3 p-4">
            <div className="flex-1">
              <Field
                icon={<Save size={16} />}
                placeholder="Enter phone number to save the draft"
                onChange={(v) => updateField("phone", v)}
              />
            </div>
            <ArrowRight className="text-white/70 shrink-0" size={18} />
          </div>
          {/* DETAILS */}
          <div className="bg-black/30 rounded-xl p-4 flex flex-col gap-4">
            <Field
              icon={<Calendar size={16} />}
              placeholder="Date and time"
              onChange={(v) => updateField("date", v)}
            />
            <div className="border-t border-white/20" />
            <Field
              icon={<MapPin size={16} />}
              placeholder="Location"
              onChange={(v) => updateField("location", v)}
            />
            <div className="border-t border-white/20" />
            <Field
              icon={<DollarSign size={16} />}
              placeholder="Cost per person"
              onChange={(v) => updateField("cost", v)}
            />
          </div>
          {/* DESCRIPTION */}
          <textarea
            rows={3}
            placeholder="Describe your event"
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full rounded-xl px-4 py-3 bg-black/30 text-white placeholder-white/70 outline-none resize-none"
          />
          {/* DYNAMIC INPUTS (appear below description) */}
          {selectedIds.map((id) => {
            const action = ACTIONS.find((a) => a.id === id);
            return action ? <div key={id}>{action.render()}</div> : null;
          })}
          {/* Announcements now added via button selection */}
          {/* ACTIONS */}
          <div className="flex gap-2 flex-wrap">
            {visibleActions.map((a) => (
              <ActionButton
                key={a.id}
                label={a.label}
                onClick={() => handleSelect(a.id)}
              />
            ))}
          </div>
          {/* CUSTOMIZE */}
          <div className="bg-black/30 rounded-2xl p-6 flex flex-col items-center gap-3 relative overflow-hidden">
            {/* Left floating icons */}
            <ImageIcon
              size={24}
              className="absolute left-10 top-1/4 text-pink-300/40"
            />
            <LinkIcon
              size={20}
              className="absolute left-6 top-2/3 text-purple-300/40"
            />
            <Speaker
              size={22}
              className="absolute left-20 bottom-2/4 text-pink-300/40"
            />

            {/* Right floating icons */}
            <ImageIcon
              size={24}
              className="absolute right-4 top-1/3 text-indigo-300/40"
            />
            <LinkIcon
              size={20}
              className="absolute right-3 bottom-1/3 text-purple-300/40"
            />
            <Speaker
              size={22}
              className="absolute right-20 bottom-2/4 text-indigo-300/40"
            />

            <p className="text-white/80 py-10 text-center font-medium relative z-10">
              Customize your
              <br />
              event your way
            </p>
            <button
              type="button"
              className="bg-white/20 hover:bg-white/30 w-full text-white px-6 py-2 rounded-xl transition relative z-10"
              onClick={() => document.getElementById("customizeInput").click()}
            >
              Customize
            </button>
            <input
              type="file"
              id="customizeInput"
              accept="image/*"
              style={{ display: "none" }}
            />
          </div>
          {/* SUBMIT */}
          <button
            type="submit"
            className="mt-auto bg-gradient-to-r bg-gray-300/20 text-green-300 font-semibold py-3 rounded-2xl hover:opacity-90 transition flex flex-col items-center justify-center"
          >
            <Rocket size={18} />
            {saved ? "Saved!" : "Go live"}
          </button>
        </section>
      </form>
    </div>
  );
}
