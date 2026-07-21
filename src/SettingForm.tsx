import { useEffect, useState, type FormEvent } from "react";

type Settings = {
  username: string;
  email: string;
  darkMode: boolean;
  notificationsEnabled: boolean;
  dailySummary: "off" | "morning" | "evening";
};

const STORAGE_KEY = "app-settings";

const defaultSettings: Settings = {
  username: "",
  email: "",
  darkMode: false,
  notificationsEnabled: true,
  dailySummary: "morning",
};

export function parseSettings(raw: string | null): Settings {
  if (!raw) {
    return defaultSettings;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<Settings>;
    return {
      ...defaultSettings,
      ...parsed,
    };
  } catch {
    return defaultSettings;
  }
}

const SettingForm = () => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    setSettings(parseSettings(stored));
  }, []);

  const handleChange = (field: keyof Settings, value: string | boolean) => {
    setSettings((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSavedAt(new Date().toLocaleString());
  };

  return (
    <div
      style={{
        maxWidth: 560,
        margin: "0 auto",
        padding: 24,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Application Settings</h1>
      <form onSubmit={handleSubmit}>
        <label style={{ display: "block", marginBottom: 16 }}>
          <span style={{ display: "block", marginBottom: 8 }}>Username</span>
          <input
            type="text"
            value={settings.username}
            onChange={(event) => handleChange("username", event.target.value)}
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 4,
              border: "1px solid #ccc",
            }}
            placeholder="Enter your username"
          />
        </label>

        <label style={{ display: "block", marginBottom: 16 }}>
          <span style={{ display: "block", marginBottom: 8 }}>Email</span>
          <input
            type="email"
            value={settings.email}
            onChange={(event) => handleChange("email", event.target.value)}
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 4,
              border: "1px solid #ccc",
            }}
            placeholder="Enter your email"
          />
        </label>

        <div
          style={{
            display: "flex",
            gap: 16,
            flexWrap: "wrap",
            marginBottom: 16,
          }}
        >
          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={(event) =>
                handleChange("darkMode", event.target.checked)
              }
            />
            Dark mode
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input
              type="checkbox"
              checked={settings.notificationsEnabled}
              onChange={(event) =>
                handleChange("notificationsEnabled", event.target.checked)
              }
            />
            Enable notifications
          </label>
        </div>

        <fieldset
          style={{
            border: "1px solid #ddd",
            padding: 16,
            borderRadius: 6,
            marginBottom: 16,
          }}
        >
          <legend style={{ padding: "0 8px" }}>Daily summary</legend>
          <label style={{ display: "block", marginBottom: 8 }}>
            <input
              type="radio"
              name="dailySummary"
              value="off"
              checked={settings.dailySummary === "off"}
              onChange={() => handleChange("dailySummary", "off")}
            />
            <span style={{ marginLeft: 8 }}>Off</span>
          </label>
          <label style={{ display: "block", marginBottom: 8 }}>
            <input
              type="radio"
              name="dailySummary"
              value="morning"
              checked={settings.dailySummary === "morning"}
              onChange={() => handleChange("dailySummary", "morning")}
            />
            <span style={{ marginLeft: 8 }}>Morning summary</span>
          </label>
          <label style={{ display: "block" }}>
            <input
              type="radio"
              name="dailySummary"
              value="evening"
              checked={settings.dailySummary === "evening"}
              onChange={() => handleChange("dailySummary", "evening")}
            />
            <span style={{ marginLeft: 8 }}>Evening summary</span>
          </label>
        </fieldset>

        <button
          type="submit"
          style={{
            padding: "12px 20px",
            borderRadius: 6,
            border: "none",
            backgroundColor: "#1f6feb",
            color: "white",
            cursor: "pointer",
          }}
        >
          Save Settings
        </button>
      </form>

      {savedAt ? (
        <p style={{ marginTop: 16, color: "#0366d6" }}>
          Settings saved at {savedAt}.
        </p>
      ) : null}
    </div>
  );
};

export default SettingForm;
