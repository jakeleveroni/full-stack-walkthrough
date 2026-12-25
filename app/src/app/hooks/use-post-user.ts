import { useState } from "react";
import { API_BASE_URL } from "../api";

export function usePostUser() {
  const [submitting, setSubmitting] = useState(false);

  async function postUser(name: string, email: string) {
    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email }),
      });
      if (!response.ok) {
        let message = `Error creating user: ${response.statusText}`;
        try {
          const errorData = (await response.json()) as { error?: string };
          if (errorData.error) {
            message = `Error creating user: ${errorData.error}`;
          }
        } catch {
          // Response body was not JSON; keep the status text fallback.
        }
        throw new Error(message);
      }
      return await response.json();
    } finally {
      setSubmitting(false);
    }
  }

  return { postUser, submitting };
}
