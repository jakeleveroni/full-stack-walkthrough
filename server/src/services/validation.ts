export type ValidUserInput = {
  name: string;
  email: string;
};

export type UserValidationResult =
  | { ok: true; value: ValidUserInput }
  | { ok: false; error: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validate and normalize a `POST /api/users` request body. */
export function validateCreateUserRequest(
  input: unknown,
): UserValidationResult {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { ok: false, error: "Request body must be a JSON object" };
  }

  const { name, email } = input as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string") {
    return { ok: false, error: "Missing required fields: name and email" };
  }

  const trimmedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();
  if (!trimmedName || !normalizedEmail) {
    return { ok: false, error: "Missing required fields: name and email" };
  }
  if (trimmedName.length > 100) {
    return {
      ok: false,
      error: "Name must be 100 characters or fewer",
    };
  }
  if (normalizedEmail.length > 255) {
    return {
      ok: false,
      error: "Email must be 255 characters or fewer",
    };
  }
  if (!EMAIL_PATTERN.test(normalizedEmail)) {
    return { ok: false, error: "Invalid email address" };
  }

  return { ok: true, value: { name: trimmedName, email: normalizedEmail } };
}
