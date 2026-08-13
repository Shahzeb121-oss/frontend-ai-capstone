import { describe, expect, it } from "vitest";
import { settingsSchema } from "../schemas/settingsSchema";

const validSettings = {
  displayName: "Jane Doe",
  email: "jane@example.com",
  username: "jane_doe",
  bio: "Building thoughtful interfaces.",
  website: "https://example.com",
  theme: "system" as const,
  language: "en" as const,
  accountActivityEmails: true,
  marketingEmails: false,
};

describe("settingsSchema", () => {
  it("accepts valid settings", () => {
    expect(settingsSchema.safeParse(validSettings).success).toBe(true);
  });

  it("rejects display names shorter than 2 characters", () => {
    const result = settingsSchema.safeParse({
      ...validSettings,
      displayName: "J",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.displayName?.[0]).toMatch(
        /at least 2 characters/i,
      );
    }
  });

  it("rejects display names longer than 50 characters", () => {
    const result = settingsSchema.safeParse({
      ...validSettings,
      displayName: "a".repeat(51),
    });

    expect(result.success).toBe(false);
  });

  it("rejects invalid email addresses", () => {
    const result = settingsSchema.safeParse({
      ...validSettings,
      email: "not-an-email",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.email?.[0]).toMatch(
        /valid email/i,
      );
    }
  });

  it("rejects usernames with invalid characters", () => {
    const result = settingsSchema.safeParse({
      ...validSettings,
      username: "bad-user",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.username?.[0]).toMatch(
        /letters, numbers, and underscores/i,
      );
    }
  });

  it("rejects usernames outside the 3-20 character range", () => {
    expect(
      settingsSchema.safeParse({ ...validSettings, username: "ab" }).success,
    ).toBe(false);
    expect(
      settingsSchema.safeParse({
        ...validSettings,
        username: "a".repeat(21),
      }).success,
    ).toBe(false);
  });

  it("allows an empty bio and website", () => {
    const result = settingsSchema.safeParse({
      ...validSettings,
      bio: "",
      website: "",
    });

    expect(result.success).toBe(true);
  });

  it("rejects bios longer than 160 characters", () => {
    const result = settingsSchema.safeParse({
      ...validSettings,
      bio: "a".repeat(161),
    });

    expect(result.success).toBe(false);
  });

  it("rejects non-HTTPS website URLs", () => {
    const result = settingsSchema.safeParse({
      ...validSettings,
      website: "http://example.com",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.website?.[0]).toMatch(
        /HTTPS URL/i,
      );
    }
  });

  it("requires marketing emails to stay disabled without account activity emails", () => {
    const result = settingsSchema.safeParse({
      ...validSettings,
      accountActivityEmails: false,
      marketingEmails: true,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.marketingEmails?.[0]).toMatch(
        /account activity notifications/i,
      );
    }
  });

  it("allows marketing emails when account activity emails are enabled", () => {
    const result = settingsSchema.safeParse({
      ...validSettings,
      accountActivityEmails: true,
      marketingEmails: true,
    });

    expect(result.success).toBe(true);
  });
});
