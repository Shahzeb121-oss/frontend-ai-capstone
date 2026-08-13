import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { SettingsForm } from "./SettingsForm";
import * as settingsModule from "../schemas/settingsSchema";

describe("SettingsForm", () => {
  it("renders profile, preference, and notification sections", () => {
    render(<SettingsForm />);

    expect(screen.getByRole("heading", { name: /settings/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/display name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^username/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^bio/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^website/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^theme/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^language/i)).toBeInTheDocument();
    expect(
      screen.getByLabelText(/account activity emails/i),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/marketing emails/i)).toBeInTheDocument();
  });

  it("shows inline validation errors for invalid input", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    await user.type(screen.getByLabelText(/display name/i), "J");
    await user.tab();

    expect(
      await screen.findByText(/display name must be at least 2 characters/i),
    ).toBeInTheDocument();

    await user.clear(screen.getByLabelText(/^email/i));
    await user.type(screen.getByLabelText(/^email/i), "invalid-email");
    await user.tab();

    expect(
      await screen.findByText(/enter a valid email address/i),
    ).toBeInTheDocument();
  });

  it("disables marketing emails until account activity emails are enabled", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const accountActivity = screen.getByLabelText(/account activity emails/i);
    const marketing = screen.getByLabelText(/marketing emails/i);

    expect(accountActivity).toBeChecked();
    expect(marketing).not.toBeDisabled();

    await user.click(accountActivity);

    expect(accountActivity).not.toBeChecked();
    expect(marketing).toBeDisabled();
    expect(marketing).not.toBeChecked();
  });

  it("resets the form to default values", async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const displayName = screen.getByLabelText(/display name/i);
    await user.clear(displayName);
    await user.type(displayName, "Changed Name");

    expect(displayName).toHaveValue("Changed Name");

    await user.click(screen.getByRole("button", { name: "Reset" }));

    expect(displayName).toHaveValue("");
  });

  it("shows a success message after a valid submission", async () => {
    const user = userEvent.setup();
    const saveSpy = vi
      .spyOn(settingsModule, "saveSettings")
      .mockResolvedValue({
        displayName: "Jane Doe",
        email: "jane@example.com",
        username: "jane_doe",
        bio: "",
        website: "",
        theme: "system",
        language: "en",
        accountActivityEmails: true,
        marketingEmails: false,
      });

    render(<SettingsForm />);

    await user.type(screen.getByLabelText(/display name/i), "Jane Doe");
    await user.type(screen.getByLabelText(/^email/i), "jane@example.com");
    await user.type(screen.getByLabelText(/^username/i), "jane_doe");
    await user.click(screen.getByRole("button", { name: /save settings/i }));

    expect(
      await screen.findByText(/settings were saved successfully/i),
    ).toBeInTheDocument();
    expect(saveSpy).toHaveBeenCalledTimes(1);

    saveSpy.mockRestore();
  });

  it("disables controls while submitting", async () => {
    const user = userEvent.setup();
    let resolveSave!: (value: settingsModule.SettingsFormValues) => void;
    const pendingSave = new Promise<settingsModule.SettingsFormValues>(
      (resolve) => {
        resolveSave = resolve;
      },
    );

    vi.spyOn(settingsModule, "saveSettings").mockReturnValue(pendingSave);

    render(<SettingsForm />);

    await user.type(screen.getByLabelText(/display name/i), "Jane Doe");
    await user.type(screen.getByLabelText(/^email/i), "jane@example.com");
    await user.type(screen.getByLabelText(/^username/i), "jane_doe");

    const submitButton = screen.getByRole("button", { name: "Save settings" });
    await user.click(submitButton);

    await waitFor(() => {
      expect(submitButton).toHaveTextContent(/saving/i);
      expect(submitButton).toBeDisabled();
    });

    expect(screen.getByLabelText(/display name/i)).toBeDisabled();
    expect(screen.getByRole("button", { name: "Reset" })).toBeDisabled();
    expect(document.querySelector("form")).toHaveAttribute("aria-busy", "true");

    resolveSave({
      displayName: "Jane Doe",
      email: "jane@example.com",
      username: "jane_doe",
      bio: "",
      website: "",
      theme: "system",
      language: "en",
      accountActivityEmails: true,
      marketingEmails: false,
    });

    await waitFor(() => {
      expect(submitButton).toHaveTextContent(/save settings/i);
      expect(document.querySelector("form")).toHaveAttribute("aria-busy", "false");
    });

    vi.restoreAllMocks();
  });
});
