import { useEffect, useState, type FormEvent } from "react";

type Settings = {
  username: string;
  email: string;
  darkMode: boolean;
  notificationsEnabled: boolean;
  dailySummary: "off" | "morning" | "evening";
};

type SettingsErrors = Partial<
  Record<keyof Pick<Settings, "username" | "email">, string>
>;

const STORAGE_KEY = "app-settings";

const defaultSettings: Settings = {
  username: "",
  email: "",
  darkMode: false,
  notificationsEnabled: true,
  dailySummary: "morning",
};

function parseSettings(raw: string | null): Settings {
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

function validateSettings(settings: Settings): SettingsErrors {
  const errors: SettingsErrors = {};

  if (!settings.username.trim()) {
    errors.username = "Username is required.";
  }

  if (!settings.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^\S+@\S+\.\S+$/.test(settings.email)) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}

const SettingForm = () => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [errors, setErrors] = useState<SettingsErrors>({});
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

    if (field === "username" || field === "email") {
      setErrors((current) => ({
        ...current,
        [field]: undefined,
      }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateSettings(settings);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSavedAt(null);
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    setSavedAt(new Date().toLocaleString());
    setErrors({});
  };

  return (
    <div
      style={{
        maxWidth: 600,
        margin: "0 auto",
        padding: 24,
        fontFamily: "Inter, Arial, sans-serif",
      }}
    >
      <h1>Application Settings</h1>
      <p style={{ color: "#555", marginBottom: 24 }}>
        Update your profile preferences and save them locally. Required fields
        are marked with an asterisk.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <label style={{ display: "block", marginBottom: 20 }}>
          <span style={{ display: "block", marginBottom: 8 }}>
            Username{" "}
            <span aria-hidden="true" style={{ color: "#d00" }}>
              *
            </span>
          </span>
          <input
            id="username"
            type="text"
            value={settings.username}
            onChange={(event) => handleChange("username", event.target.value)}
            aria-invalid={Boolean(errors.username)}
            aria-describedby={errors.username ? "username-error" : undefined}
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 8,
              border: errors.username ? "1px solid #d00" : "1px solid #ccc",
            }}
            placeholder="Enter your username"
          />
          {errors.username ? (
            <div
              id="username-error"
              role="alert"
              style={{ color: "#d00", marginTop: 8 }}
            >
              {errors.username}
            </div>
          ) : null}
        </label>

        <label style={{ display: "block", marginBottom: 20 }}>
          <span style={{ display: "block", marginBottom: 8 }}>
            Email{" "}
            <span aria-hidden="true" style={{ color: "#d00" }}>
              *
            </span>
          </span>
          <input
            id="email"
            type="email"
            value={settings.email}
            onChange={(event) => handleChange("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 8,
              border: errors.email ? "1px solid #d00" : "1px solid #ccc",
            }}
            placeholder="Enter your email"
          />
          {errors.email ? (
            <div
              id="email-error"
              role="alert"
              style={{ color: "#d00", marginTop: 8 }}
            >
              {errors.email}
            </div>
          ) : null}
        </label>

        <div
          style={{
            display: "flex",
            gap: 20,
            flexWrap: "wrap",
            marginBottom: 20,
          }}
        >
          <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={(event) =>
                handleChange("darkMode", event.target.checked)
              }
            />
            Dark mode
          </label>

          <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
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
            padding: 18,
            borderRadius: 8,
            marginBottom: 24,
          }}
        >
          <legend style={{ padding: "0 8px", fontWeight: 600 }}>
            Daily summary schedule
          </legend>
          <label style={{ display: "block", marginBottom: 10 }}>
            <input
              type="radio"
              name="dailySummary"
              value="off"
              checked={settings.dailySummary === "off"}
              onChange={() => handleChange("dailySummary", "off")}
            />
            <span style={{ marginLeft: 10 }}>Off</span>
          </label>
          <label style={{ display: "block", marginBottom: 10 }}>
            <input
              type="radio"
              name="dailySummary"
              value="morning"
              checked={settings.dailySummary === "morning"}
              onChange={() => handleChange("dailySummary", "morning")}
            />
            <span style={{ marginLeft: 10 }}>Morning summary</span>
          </label>
          <label style={{ display: "block" }}>
            <input
              type="radio"
              name="dailySummary"
              value="evening"
              checked={settings.dailySummary === "evening"}
              onChange={() => handleChange("dailySummary", "evening")}
            />
            <span style={{ marginLeft: 10 }}>Evening summary</span>
          </label>
        </fieldset>

        <button
          type="submit"
          style={{
            padding: "12px 20px",
            borderRadius: 8,
            border: "none",
            backgroundColor: "#1f6feb",
            color: "white",
            cursor: "pointer",
          }}
        >
          Save Settings
        </button>
      </form>

      <div
        aria-live="polite"
        role="status"
        style={{ minHeight: 28, marginTop: 20 }}
      >
        {savedAt ? (
          <p style={{ margin: 0, color: "#1a7f37" }}>
            Settings saved at {savedAt}.
          </p>
        ) : null}
      </div>
    </div>
  );
};

export default SettingForm;
