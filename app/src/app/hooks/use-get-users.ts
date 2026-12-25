import { useCallback, useEffect, useState } from "react";
import { API_BASE_URL } from "../api";

export type User = {
  id: number;
  name: string;
  email: string;
};

export function useGetUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/api/users`);
      if (!response.ok) {
        throw new Error(`Error fetching users: ${response.statusText}`);
      }
      const payload = (await response.json()) as { data?: User[] };
      setUsers(payload.data ?? []);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      setError(
        error instanceof Error ? error.message : "Failed to fetch users",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchUsers();
  }, [fetchUsers]);

  return { users, loading, error, refetch: fetchUsers };
}
