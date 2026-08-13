# FE-03 AI-Assisted Workflow Review

## Round 1 — Vague Prompt

The first implementation used the deliberately vague prompt: “Create a settings form with validation for my project.” The AI produced a surprisingly complete Settings form using React Hook Form and Zod. It included profile fields, preferences, notification settings, validation, reset behavior, loading state, and a success message. The production build passed successfully.

However, the review exposed important weaknesses. The generated project included an `npm run lint` script, but ESLint failed because the required `eslint.config.js` configuration file was missing. No automated test files were generated either. The feature worked during manual testing, but there was no automated evidence that its validation and important behaviors would continue to work after future changes. The vague prompt also left accessibility requirements, edge cases, and verification responsibilities to the AI's judgment.

## Round 2 — Precise Prompt

The second implementation used a fresh session and a detailed specification. The prompt required the AI to inspect the project, create a short plan, use React Hook Form and Zod, follow specific validation rules, handle accessibility, cover edge cases, create tests, and run build, lint, and test checks. The resulting project included an ESLint configuration and two automated test files: `SettingsForm.test.tsx` and `settingsSchema.test.ts`.

The verification results were significantly stronger. The production build passed, ESLint passed, and all 17 automated tests passed. The tests covered rendering, invalid input validation, reset behavior, successful submission, and submitting-state behavior.

## Comparison and Review Effort

Round 1 was faster to start because it required only one sentence, but more manual review was necessary to discover missing verification and tooling problems. Round 2 required more effort in writing the prompt and planning the implementation, but it reduced review uncertainty because the AI was explicitly required to test and verify its work.

The main lesson is that a vague prompt can produce functional code, but a precise specification creates a more repeatable and verifiable engineering workflow. For future work, I will use an explore-plan-code-test-verify loop rather than accepting AI-generated code based only on whether the UI appears to work.