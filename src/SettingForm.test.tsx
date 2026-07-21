import { describe, it, expect } from "vitest";
import { parseSettings } from "./SettingForm";

describe("parseSettings", () => {
  it("returns default settings when input is null", () => {
    expect(parseSettings(null)).toEqual({
      username: "",
      email: "",
      darkMode: false,
      notificationsEnabled: true,
      dailySummary: "morning",
    });
  });

  it("parses valid JSON settings", () => {
    const raw = JSON.stringify({
      username: "testuser",
      email: "test@example.com",
      darkMode: true,
      notificationsEnabled: false,
      dailySummary: "evening",
    });

    expect(parseSettings(raw)).toEqual({
      username: "testuser",
      email: "test@example.com",
      darkMode: true,
      notificationsEnabled: false,
      dailySummary: "evening",
    });
  });
});
