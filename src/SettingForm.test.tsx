import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import SettingForm from "./SettingForm";

describe("SettingForm", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("renders all settings inputs", () => {
    render(<SettingForm />);

    expect(screen.getByLabelText(/Username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Dark mode/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Enable notifications/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /save settings/i }),
    ).toBeInTheDocument();
  });

  it("shows errors for missing required fields", async () => {
    render(<SettingForm />);

    fireEvent.click(screen.getByRole("button", { name: /save settings/i }));

    expect(
      await screen.findByText(/Username is required/i),
    ).toBeInTheDocument();
    expect(await screen.findByText(/Email is required/i)).toBeInTheDocument();
  });

  it("shows an error for invalid email and saves valid settings", async () => {
    render(<SettingForm />);

    fireEvent.change(screen.getByLabelText(/Username/i), {
      target: { value: "Test User" },
    });
    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "invalid-email" },
    });

    fireEvent.click(screen.getByRole("button", { name: /save settings/i }));

    expect(
      await screen.findByText(/Enter a valid email address/i),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Email/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.click(screen.getByRole("button", { name: /save settings/i }));

    expect(await screen.findByText(/Settings saved at/i)).toBeInTheDocument();
    expect(window.localStorage.getItem("app-settings")).toContain(
      "test@example.com",
    );
  });
});
