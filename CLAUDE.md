# Project Rules

## Forms and Validation

All forms must use React Hook Form with Zod schemas for validation. Do not use uncontrolled form inputs or duplicate validation logic inside components.

## Accessibility

Every form control must have an associated accessible label, clear inline validation feedback, keyboard-accessible interactions, and appropriate ARIA/live-region behavior for important status messages.

## Verification

Before considering a feature complete, run `npm run build`, `npm run lint`, and `npm test`. Fix all failures before committing the implementation.

## Testing

New forms must include automated tests covering validation errors, valid submission, reset behavior, and important loading/submission states.