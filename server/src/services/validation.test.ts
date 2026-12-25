import { describe, expect, test } from "bun:test";
import { validateCreateUserRequest } from "./validation";

describe("validateCreateUserRequest", () => {
  test("trims the name and normalizes email casing", () => {
    expect(
      validateCreateUserRequest({
        name: "  Jake  ",
        email: "  Jake@Example.COM ",
      }),
    ).toEqual({
      ok: true,
      value: { name: "Jake", email: "jake@example.com" },
    });
  });

  test("rejects non-object bodies", () => {
    for (const input of [null, undefined, "name", 42, []]) {
      expect(validateCreateUserRequest(input)).toEqual({
        ok: false,
        error: "Request body must be a JSON object",
      });
    }
  });

  test("rejects missing or non-string fields", () => {
    const expected = {
      ok: false,
      error: "Missing required fields: name and email",
    };
    expect(validateCreateUserRequest({ name: "Jake" })).toEqual(expected);
    expect(validateCreateUserRequest({ name: "Jake", email: "" })).toEqual(
      expected,
    );
    expect(validateCreateUserRequest({ name: 123, email: "a@b.co" })).toEqual(
      expected,
    );
  });

  test("rejects invalid emails and overlong fields", () => {
    expect(
      validateCreateUserRequest({ name: "Jake", email: "not-an-email" }),
    ).toEqual({ ok: false, error: "Invalid email address" });
    expect(
      validateCreateUserRequest({ name: "x".repeat(101), email: "a@b.co" }),
    ).toEqual({ ok: false, error: "Name must be 100 characters or fewer" });
    expect(
      validateCreateUserRequest({
        name: "Jake",
        email: `${"a".repeat(252)}@b.co`,
      }),
    ).toEqual({ ok: false, error: "Email must be 255 characters or fewer" });
  });
});
